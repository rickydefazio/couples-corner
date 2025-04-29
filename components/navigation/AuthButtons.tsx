import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignUpButton,
  UserButton,
} from '@clerk/nextjs';

export default function AuthButtons() {
  return (
    <div className="flex flex-col items-center gap-2 sm:flex-row">
      <SignedOut>
        <SignInButton>
          <button
            className={`border-primary bg-primary hover:bg-primary-dark inline-flex h-9 w-20 cursor-pointer items-center justify-center rounded-md border text-sm font-bold text-white shadow-sm transition-colors active:scale-95 sm:w-26`}
          >
            Sign In
          </button>
        </SignInButton>
        <SignUpButton>
          <button className="border-primary text-primary inline-flex h-9 w-20 cursor-pointer items-center justify-center rounded-md border bg-white px-4 py-2 text-sm font-bold shadow-sm transition-colors hover:bg-red-50 active:scale-95 sm:w-26">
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
