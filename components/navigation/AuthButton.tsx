import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/nextjs';
export default function AuthButton() {
  return (
    <div className="flex flex-col items-center gap-2 lg:flex-row">
      <SignedOut>
        <SignInButton>
          <button
            className={`border-primary bg-primary hover:bg-primary-dark inline-flex h-10 w-28 cursor-pointer items-center justify-center rounded-md border text-lg font-bold text-white shadow-sm transition-colors active:scale-95 lg:h-8 lg:w-24 lg:text-base`}
          >
            Sign In
          </button>
        </SignInButton>
      </SignedOut>
      <SignedIn>
        {/* TODO: Need a way to create my own 'delete account' button instead of the default one */}
        <UserButton
          userProfileMode="navigation"
          userProfileUrl="/settings"
          fallback={
            <div className="h-7 w-7 animate-pulse rounded-full bg-gray-200" />
          }
        />
      </SignedIn>
    </div>
  );
}
