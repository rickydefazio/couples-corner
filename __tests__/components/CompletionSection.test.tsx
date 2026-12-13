import CompletionSection from '@/components/moment/CompletionSection';
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

const { rpc, confetti, router } = vi.hoisted(() => ({
  rpc: vi.fn(),
  confetti: vi.fn(),
  router: { push: vi.fn(), refresh: vi.fn() },
}));

vi.mock('@/lib/supabase/useSupabaseClient', () => ({
  useSupabaseClient: () => ({ rpc }),
}));
vi.mock('@/hooks/useConfettiFireworks', () => ({
  useConfettiFireworks: () => confetti,
}));
vi.mock('next/navigation', () => ({ useRouter: () => router }));

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.resetAllMocks();
});

function renderCapture() {
  render(<CompletionSection momentId="activity" />);
  return screen.getByRole<HTMLButtonElement>('button', {
    name: 'Capture Moment',
  });
}

function expectNoSuccess() {
  expect(confetti).not.toHaveBeenCalled();
  expect(router.push).not.toHaveBeenCalled();
  expect(router.refresh).not.toHaveBeenCalled();
}

it('submits once, waits for persistence and then refreshes the dashboard', async () => {
  const pending = Promise.withResolvers<unknown>();
  rpc.mockReturnValue(pending.promise);
  const button = renderCapture();
  fireEvent.click(button);
  fireEvent.click(button);
  expect(button.disabled).toBe(true);
  expect(rpc).toHaveBeenCalledExactlyOnceWith('capture_moment', {
    p_moment_id: 'activity',
  });
  await vi.advanceTimersByTimeAsync(2000);
  expectNoSuccess();

  await act(async () => pending.resolve({ data: true, error: null }));
  expect(confetti).toHaveBeenCalledOnce();
  expect(button.textContent).toContain('Moment saved!');
  expect(button.disabled).toBe(true);
  expect(router.push).not.toHaveBeenCalled();
  await vi.advanceTimersByTimeAsync(1500);
  expect(router.push).toHaveBeenCalledExactlyOnceWith('/dashboard');
  expect(router.refresh).toHaveBeenCalledOnce();
});

it('shows a recoverable error after rejection and clears it on retry', async () => {
  rpc.mockResolvedValueOnce({ error: { message: 'internal' }, status: 403 });
  rpc.mockResolvedValueOnce({ data: true, error: null });
  const button = renderCapture();
  await act(async () => {
    fireEvent.click(button);
  });
  expect(screen.getByRole('alert').textContent).toMatch(/try again/i);
  expect(screen.queryByText(/internal/)).toBeNull();
  expect(button.disabled).toBe(false);
  await vi.advanceTimersByTimeAsync(2000);
  expectNoSuccess();

  await act(async () => {
    fireEvent.click(button);
  });
  expect(screen.queryByRole('alert')).toBeNull();
  expect(rpc).toHaveBeenCalledTimes(2);
  expect(confetti).toHaveBeenCalledOnce();
});

it.each([
  ['lost connection', () => Promise.reject(new Error('network'))],
  [
    'fetch error',
    () => Promise.resolve({ status: 0, error: { message: 'offline' } }),
  ],
  ['missing confirmation', () => Promise.resolve({ data: null, error: null })],
] as const)('does not automatically retry after %s', async (_, response) => {
  rpc.mockImplementation(response);
  const button = renderCapture();
  await act(async () => {
    fireEvent.click(button);
  });
  await vi.advanceTimersByTimeAsync(2000);
  expect(screen.getByRole('alert').textContent).toMatch(
    /check your dashboard/i
  );
  expect(button.disabled).toBe(false);
  expect(rpc).toHaveBeenCalledOnce();
  expectNoSuccess();
  fireEvent.click(screen.getByRole('button', { name: 'View dashboard' }));
  expect(router.push).toHaveBeenCalledWith('/dashboard');
  expect(router.refresh).toHaveBeenCalledOnce();
});

it('explains when existing counts need review', async () => {
  rpc.mockResolvedValue({ error: { code: 'PCC01' }, status: 400 });
  const button = renderCapture();
  await act(async () => {
    fireEvent.click(button);
  });
  expect(screen.getByRole('alert').textContent).toMatch(/contact support/i);
  expectNoSuccess();
});
