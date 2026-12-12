import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const projectId = process.env.SUPABASE_PROJECT_ID;
if (!projectId)
  throw new Error('Set SUPABASE_PROJECT_ID in .env or the shell.');

// Keep the existing types intact if the CLI fails.
const types = execFileSync('supabase', [
  'gen',
  'types',
  '--lang=typescript',
  '--schema=public',
  `--remote=${projectId}`,
  '--workdir=lib',
]);
writeFileSync('database.types.ts', types);
