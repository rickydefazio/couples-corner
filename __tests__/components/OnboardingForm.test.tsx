import { completeOnboarding } from '@/app/_actions/completeOnboarding';
import OnboardingForm from '@/components/onboarding/OnboardingForm';
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

const { reload, replace, useUser } = vi.hoisted(() => ({
  reload: vi.fn(),
  replace: vi.fn(),
  useUser: vi.fn(),
}));

vi.mock('@/app/_actions/completeOnboarding', () => ({
  completeOnboarding: vi.fn(),
}));
vi.mock('@clerk/nextjs', () => ({
  useUser: () => useUser() ?? { user: { reload } },
}));

beforeEach(() => {
  vi.stubGlobal('location', { ...window.location, replace });
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.resetAllMocks();
});

function submitForm() {
  render(<OnboardingForm />);
  fireEvent.change(screen.getByLabelText(/your first name/i), {
    target: { value: 'Sam' },
  });
  fireEvent.change(screen.getByLabelText(/partner's first name/i), {
    target: { value: 'Alex' },
  });
  fireEvent.change(screen.getByLabelText(/relationship begin/i), {
    target: { value: '2020-01-01' },
  });
  fireEvent.click(screen.getByRole('button', { name: /begin/i }));
}

it('waits for updated Clerk metadata before opening the dashboard', async () => {
  vi.mocked(completeOnboarding).mockResolvedValue({
    success: true,
    message: '',
    coupleId: '1',
  });
  const session = Promise.withResolvers<void>();
  reload.mockReturnValue(session.promise);
  submitForm();
  await waitFor(() => expect(reload).toHaveBeenCalledOnce());
  expect(replace).not.toHaveBeenCalled();
  session.resolve();
  await waitFor(() => expect(replace).toHaveBeenCalledWith('/dashboard'));
  expect(completeOnboarding).toHaveBeenCalledOnce();
});

it('keeps the user on the form when onboarding fails', async () => {
  vi.mocked(completeOnboarding).mockResolvedValue({
    success: false,
    message: 'Unable to save',
    coupleId: '',
  });
  submitForm();
  await screen.findByText(/Unable to save/);
  expect(reload).not.toHaveBeenCalled();
  expect(replace).not.toHaveBeenCalled();
});

const saved = { success: true, message: '', coupleId: '1' };

it('does not skip session refresh when there is no Clerk user', async () => {
  useUser.mockReturnValue({ user: null });
  vi.mocked(completeOnboarding).mockResolvedValueOnce(saved);
  submitForm();
  expect((await screen.findByRole('alert')).textContent).toMatch(
    /sign in again/i
  );
  expect(reload).not.toHaveBeenCalled();
  expect(replace).not.toHaveBeenCalled();
});

it('prevents a second submission while the server is saving', async () => {
  const pending = Promise.withResolvers<typeof saved>();
  vi.mocked(completeOnboarding).mockReturnValueOnce(pending.promise);
  submitForm();
  const button = screen.getByRole('button') as HTMLButtonElement;
  expect(button.disabled).toBe(true);
  fireEvent.click(button);
  expect(completeOnboarding).toHaveBeenCalledOnce();
  const data = vi.mocked(completeOnboarding).mock.calls[0][1];
  expect(data.get('timeZone')).toBe(
    Intl.DateTimeFormat().resolvedOptions().timeZone
  );
  pending.resolve(saved);
  await waitFor(() => expect(replace).toHaveBeenCalledOnce());
});

it('keeps values and allows corrections after server validation', async () => {
  vi.mocked(completeOnboarding)
    .mockResolvedValueOnce({
      success: false,
      message: 'Please enter your first name.',
      coupleId: '',
      formData: {
        firstName: '',
        partnerFirstName: 'Alex',
        relationshipStartDate: '2020-01-01',
      },
    })
    .mockResolvedValueOnce(saved);
  submitForm();
  await screen.findByRole('alert');
  expect(screen.getByDisplayValue('Alex')).toBeDefined();
  expect(screen.getByDisplayValue('2020-01-01')).toBeDefined();
  const firstName = screen.getByLabelText(
    /your first name/i
  ) as HTMLInputElement;
  expect(firstName.value).toBe('');
  fireEvent.change(firstName, { target: { value: 'Taylor' } });
  fireEvent.click(screen.getByRole('button', { name: /begin/i }));
  await waitFor(() => expect(replace).toHaveBeenCalledOnce());
  expect(vi.mocked(completeOnboarding).mock.calls[1][1].get('firstName')).toBe(
    'Taylor'
  );
});

it('retains the form on a lost response and waits for a manual retry', async () => {
  vi.mocked(completeOnboarding)
    .mockRejectedValueOnce(new Error('private'))
    .mockResolvedValueOnce(saved);
  submitForm();
  const alert = await screen.findByRole('alert');
  expect(alert.textContent).toMatch(/try again/i);
  expect(alert.textContent).not.toContain('private');
  for (const value of ['Sam', 'Alex', '2020-01-01']) {
    expect(screen.getByDisplayValue(value)).toBeDefined();
  }
  expect(completeOnboarding).toHaveBeenCalledOnce();
  expect(reload).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole('button', { name: /begin/i }));
  await waitFor(() => expect(replace).toHaveBeenCalledOnce());
});

it('can finish after a metadata failure without submitting the fields again', async () => {
  vi.mocked(completeOnboarding)
    .mockResolvedValueOnce({
      success: false,
      message: 'Profile saved',
      coupleId: '',
      resume: true,
    })
    .mockResolvedValueOnce(saved);
  submitForm();
  await screen.findByRole('alert');
  expect(reload).not.toHaveBeenCalled();
  expect(screen.queryByRole('textbox')).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: /try again/i }));
  await waitFor(() => expect(replace).toHaveBeenCalledOnce());
  const retry = vi.mocked(completeOnboarding).mock.calls[1][1];
  expect(retry.get('intent')).toBe('resume');
  expect(retry.has('firstName')).toBe(false);
  expect(retry.has('relationshipStartDate')).toBe(false);
});

it('requests a fresh dashboard document after resuming with no fields', async () => {
  vi.mocked(completeOnboarding).mockResolvedValueOnce(saved);
  render(<OnboardingForm hasProfile />);
  expect(screen.queryByRole('textbox')).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: /continue/i }));
  await waitFor(() =>
    expect(replace).toHaveBeenCalledExactlyOnceWith('/dashboard')
  );
  expect(reload).toHaveBeenCalledOnce();
  expect(vi.mocked(completeOnboarding).mock.calls[0][1].get('intent')).toBe(
    'resume'
  );
});

it('retries only the session refresh if Clerk reload fails', async () => {
  vi.mocked(completeOnboarding).mockResolvedValueOnce(saved);
  reload.mockRejectedValueOnce(new Error('private'));
  submitForm();
  const alert = await screen.findByRole('alert');
  expect(alert.textContent).toMatch(/refresh your session/i);
  expect(alert.textContent).not.toContain('private');
  expect(replace).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole('button', { name: /try again/i }));
  await waitFor(() => expect(replace).toHaveBeenCalledWith('/dashboard'));
  expect(completeOnboarding).toHaveBeenCalledOnce();
  expect(reload).toHaveBeenCalledTimes(2);
});
