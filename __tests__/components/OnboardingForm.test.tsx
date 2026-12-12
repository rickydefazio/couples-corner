import { completeOnboarding } from '@/app/_actions/completeOnboarding';
import OnboardingForm from '@/components/onboarding/OnboardingForm';
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';

const { reload, replace } = vi.hoisted(() => ({
  reload: vi.fn(),
  replace: vi.fn(),
}));

vi.mock('@/app/_actions/completeOnboarding', () => ({
  completeOnboarding: vi.fn(),
}));
vi.mock('@clerk/nextjs', () => ({ useUser: () => ({ user: { reload } }) }));
vi.mock('next/navigation', () => ({ useRouter: () => ({ replace }) }));

afterEach(() => {
  cleanup();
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
