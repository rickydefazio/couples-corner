// @vitest-environment node
import { PGlite } from '@electric-sql/pglite';
import { readdirSync, readFileSync } from 'node:fs';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';

const db = new PGlite();
const migrations = 'lib/supabase/migrations';
const alice = '00000000-0000-4000-8000-000000000001';
const bob = '00000000-0000-4000-8000-000000000002';

// Simulate the role and verified claims supplied by the API, not JWT verification.
async function signIn(subject?: string) {
  await db.exec('set role authenticated');
  await db.query("select set_config('request.jwt.claims', $1, false)", [
    JSON.stringify({ sub: subject, role: 'authenticated' }),
  ]);
}

beforeAll(async () => {
  await db.exec(`
    create role anon nologin;
    create role authenticated nologin;
    create schema auth;
    create function auth.jwt() returns jsonb language sql stable as $$
      select current_setting('request.jwt.claims', true)::jsonb
    $$;
    grant usage on schema auth to authenticated, anon;
    alter default privileges in schema public grant all on tables to anon, authenticated;
    alter default privileges in schema public grant execute on functions to anon, authenticated;
  `);
  for (const file of readdirSync(migrations)
    .filter((name) => name.endsWith('.sql'))
    .sort()) {
    await db.exec(readFileSync(`${migrations}/${file}`, 'utf8'));
  }
}, 20000);

beforeEach(async () => {
  await db.exec(`
    reset role;
    truncate public.moment_history, public.couples;
    insert into public.couples (id, clerk_id, couple_name, relationship_start_date, total_moments_completed)
    values ('${alice}', 'user_a', 'A & A', '2020-01-01', 1),
           ('${bob}', 'user_b', 'B & B', '2021-01-01', 1);
    insert into public.moment_history (couple_id, moment_id)
    values ('${alice}', 'shared'), ('${bob}', 'shared');
  `);
});

afterAll(async () => {
  await db.close();
});

describe('Supabase app roles', () => {
  it('denies anonymous reads and writes on both tables', async () => {
    await db.exec("set role anon; set request.jwt.claims = '{}'");
    for (const [table, count] of [
      ['couples', 'total_moments_completed'],
      ['moment_history', 'times_completed'],
    ]) {
      await expect(db.query(`select * from ${table}`)).rejects.toMatchObject({
        code: '42501',
      });
      await expect(
        db.query(`insert into ${table} default values`)
      ).rejects.toMatchObject({ code: '42501' });
      await expect(
        db.query(`update ${table} set ${count} = 2`)
      ).rejects.toMatchObject({ code: '42501' });
    }
  });

  it('exposes no rows if an authenticated token lacks a subject', async () => {
    await signIn();
    for (const table of ['couples', 'moment_history']) {
      expect((await db.query(`select * from ${table}`)).rows).toEqual([]);
    }
  });

  it('removes unused privileges even when the project grants them by default', async () => {
    const { rows } = await db.query(`
      select role_name, table_name, privilege
      from unnest(array['anon', 'authenticated']) as roles(role_name)
      cross join unnest(array['public.couples', 'public.moment_history']) as tables(table_name)
      cross join unnest(array['DELETE', 'TRUNCATE', 'TRIGGER', 'REFERENCES']) as perms(privilege)
      where has_table_privilege(role_name, table_name, privilege)
    `);
    expect(rows).toEqual([]);
  });

  it.each([
    ['user_a', alice],
    ['user_b', bob],
  ])('isolates reads and updates for %s', async (subject, id) => {
    await signIn(subject);
    for (const [table, key, count] of [
      ['couples', 'id', 'total_moments_completed'],
      ['moment_history', 'couple_id', 'times_completed'],
    ]) {
      const read = await db.query(`select ${key} as owner from ${table}`);
      expect(read.rows).toEqual([{ owner: id }]);
      const updated = await db.query(
        `update ${table} set ${count} = 2 returning ${key} as owner`
      );
      expect(updated.rows).toEqual([{ owner: id }]);
    }
  });

  it('allows onboarding only for the current subject and only once', async () => {
    await signIn('user_new');
    const insert = (subject: string) =>
      db.query(
        `insert into couples (clerk_id, couple_name, relationship_start_date)
         values ($1, 'C & C', '2022-01-01') returning *`,
        [subject]
      );
    await expect(insert('user_other')).rejects.toMatchObject({ code: '42501' });
    const { rows } = await insert('user_new');
    expect(rows).toMatchObject([{ clerk_id: 'user_new' }]);
    await expect(insert('user_new')).rejects.toMatchObject({ code: '23505' });
    await expect(
      db.query("update couples set clerk_id = 'user_other'")
    ).rejects.toMatchObject({ code: '42501' });
  });

  it('keeps the first profile and all existing history on onboarding retries', async () => {
    const insert = (subject: string, name: string) =>
      db.query(
        `insert into couples (clerk_id, couple_name, relationship_start_date)
         values ($1, $2, '2024-02-29')
         on conflict (clerk_id) do nothing`,
        [subject, name]
      );
    const saved = async () =>
      (
        await db.query(`select to_jsonb(c) as profile, to_jsonb(h) as history
        from couples c left join moment_history h on c.id = h.couple_id`)
      ).rows;

    await signIn('user_new');
    await insert('user_new', 'First');
    const first = await saved();
    expect(first).toMatchObject([{ profile: { couple_name: 'First' } }]);
    await insert('user_new', 'Second');
    expect(await saved()).toEqual(first);

    await signIn('user_a');
    const existing = await saved();
    expect(existing).toMatchObject([
      { profile: { id: alice }, history: { moment_id: 'shared' } },
    ]);
    await insert('user_a', 'Replacement');
    await expect(insert('user_b', 'Other')).rejects.toMatchObject({
      code: '42501',
    });
    expect(await saved()).toEqual(existing);
  });

  it('allows repeat captures but rejects duplicate history rows', async () => {
    await signIn('user_a');
    const insert =
      "insert into moment_history (couple_id, moment_id, times_completed) values ($1, 'new', $2)";
    const upsert =
      insert +
      ` on conflict (couple_id, moment_id) do update set
      couple_id = excluded.couple_id, moment_id = excluded.moment_id,
      times_completed = excluded.times_completed returning *`;
    await db.query(upsert, [alice, 1]);
    await expect(db.query(insert, [alice, 1])).rejects.toMatchObject({
      code: '23505',
    });
    await db.query(upsert, [alice, 2]);
    const { rows } = await db.query(
      "select times_completed::int as count from moment_history where moment_id = 'new'"
    );
    expect(rows).toEqual([{ count: 2 }]);
  });

  it('rejects creating or moving history under another couple', async () => {
    await signIn('user_a');
    await expect(
      db.query(
        "insert into moment_history (couple_id, moment_id) values ($1, 'other')",
        [bob]
      )
    ).rejects.toMatchObject({ code: '42501' });
    await expect(
      db.query(
        "update moment_history set couple_id = $1, moment_id = 'other'",
        [bob]
      )
    ).rejects.toMatchObject({ code: '42501' });
  });
});

describe('capture_moment', () => {
  const capture = (id: string | null) =>
    db.query('select public.capture_moment($1) as saved', [id]);

  async function counts() {
    const result = await db.query(`
      select c.total_moments_completed::int as total,
             jsonb_object_agg(h.moment_id, h.times_completed) as history
      from public.couples c join public.moment_history h on h.couple_id = c.id
      group by c.id
    `);
    return result.rows;
  }

  it('records first and repeat captures against the signed-in profile only', async () => {
    await signIn('user_a');
    expect((await capture('new')).rows).toEqual([{ saved: true }]);
    await capture('new');
    await capture('shared');
    expect(await counts()).toEqual([
      { total: 4, history: { shared: 2, new: 2 } },
    ]);
    await signIn('user_b');
    expect(await counts()).toEqual([{ total: 1, history: { shared: 1 } }]);
  });

  it('accepts a first capture with no existing history', async () => {
    await signIn('user_new');
    await db.exec(`insert into couples (clerk_id, couple_name, relationship_start_date)
      values ('user_new', 'C & C', '2022-01-01')`);
    await capture('mnop1234-qrst-5678-uvwx-90yzabcdef01');
    expect(await counts()).toEqual([
      { total: 1, history: { 'mnop1234-qrst-5678-uvwx-90yzabcdef01': 1 } },
    ]);
  });

  it('counts every queued request across activities', async () => {
    // PGlite serializes queries on one connection. Test real lock contention separately.
    await signIn('user_a');
    await Promise.all(
      Array.from({ length: 20 }, (_, i) => capture(i % 2 ? 'new' : 'shared'))
    );
    expect(await counts()).toEqual([
      { total: 21, history: { shared: 11, new: 10 } },
    ]);
  });

  it('denies anonymous, missing-subject and unknown-profile calls', async () => {
    await db.exec(`set role anon; set request.jwt.claims = '{"sub":"user_a"}'`);
    await expect(capture('shared')).rejects.toMatchObject({ code: '42501' });
    await signIn();
    await expect(capture('shared')).rejects.toMatchObject({ code: '42501' });
    await signIn('user_missing');
    await expect(capture('shared')).rejects.toMatchObject({ code: 'P0002' });
    await signIn('user_a');
    expect(await counts()).toEqual([{ total: 1, history: { shared: 1 } }]);
  });

  it('applies the caller’s history policy inside the function', async () => {
    await db.exec(`create policy block_capture on moment_history as restrictive
      for insert to authenticated with check (false)`);
    try {
      await signIn('user_a');
      await expect(capture('new')).rejects.toMatchObject({ code: '42501' });
      expect(await counts()).toEqual([{ total: 1, history: { shared: 1 } }]);
    } finally {
      await db.exec('reset role; drop policy block_capture on moment_history');
    }
  });

  it('rejects invalid activity IDs without incrementing either count', async () => {
    await signIn('user_a');
    for (const id of [null, '', '   ', 'a'.repeat(129)]) {
      await expect(capture(id)).rejects.toMatchObject({ code: '22023' });
    }
    expect(await counts()).toEqual([{ total: 1, history: { shared: 1 } }]);
  });

  it('refuses to run when history RLS is disabled', async () => {
    await db.exec('alter table moment_history disable row level security');
    try {
      await signIn('user_a');
      await expect(capture('shared')).rejects.toMatchObject({ code: '42501' });
    } finally {
      await db.exec(
        'reset role; alter table moment_history enable row level security'
      );
    }
  });

  it('rejects invalid history even if the sum matches the dashboard', async () => {
    await signIn('user_a');
    await db.exec(
      'update moment_history set times_completed = 0; update couples set total_moments_completed = 0'
    );
    await expect(capture('shared')).rejects.toMatchObject({ code: 'PCC01' });
    expect(await counts()).toEqual([{ total: 0, history: { shared: 0 } }]);
  });

  it.each([0, 3])(
    'preserves discrepancies when the stored total is %i',
    async (total) => {
      await signIn('user_a');
      await db.query('update couples set total_moments_completed = $1', [
        total,
      ]);
      await expect(capture('shared')).rejects.toMatchObject({ code: 'PCC01' });
      expect(await counts()).toEqual([{ total, history: { shared: 1 } }]);
    }
  );

  it('rolls back both inserts and increments if the profile update fails', async () => {
    await db.exec(
      'alter table couples add constraint reject_total check (total_moments_completed < 2)'
    );
    try {
      await signIn('user_a');
      for (const id of ['new', 'shared']) {
        await expect(capture(id)).rejects.toMatchObject({ code: '23514' });
        expect(await counts()).toEqual([{ total: 1, history: { shared: 1 } }]);
      }
    } finally {
      await db.exec(
        'reset role; alter table couples drop constraint reject_total'
      );
    }
  });
});
