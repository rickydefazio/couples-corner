import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignUpButton,
  UserButton,
} from '@clerk/nextjs';

// TODO: add a prop for the desktop or mobile navigation
export default function AuthButtons({ isMobile }: { isMobile?: boolean }) {
  return (
    <div className={`flex items-center gap-2 ${isMobile ? 'flex-col' : ''}`}>
      <SignedOut>
        <SignInButton>
          <button
            className={`border-primary bg-primary hover:bg-primary-dark inline-flex h-9 w-26 cursor-pointer items-center justify-center rounded-md border px-4 py-2 text-sm font-bold text-white shadow-sm transition-colors active:scale-95`}
          >
            Sign In
          </button>
        </SignInButton>
        <SignUpButton>
          <button className="border-primary text-primary inline-flex h-9 w-26 cursor-pointer items-center justify-center rounded-md border bg-white px-4 py-2 text-sm font-bold shadow-sm transition-colors hover:bg-red-50 active:scale-95">
            Sign Up
          </button>
        </SignUpButton>
      </SignedOut>
      <SignedIn>
        <UserButton />
      </SignedIn>
    </div>
  );
}
