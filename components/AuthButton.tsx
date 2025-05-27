import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/nextjs';

export default function AuthButton({ onClick }: { onClick?: () => void }) {
  return (
    <div className="flex flex-col items-center gap-2 lg:flex-row">
      <SignedOut>
        <SignInButton forceRedirectUrl={'/dashboard'}>
          <button
            onClick={onClick}
            className={`border-primary bg-primary hover:bg-primary-dark inline-flex h-10 w-28 cursor-pointer items-center justify-center rounded-md border text-lg font-bold text-white shadow-sm transition-colors active:scale-95 lg:h-8 lg:w-24 lg:text-base`}
          >
            Sign In
          </button>
        </SignInButton>
      </SignedOut>
      <SignedIn>
        <UserButton
          fallback={
            <div className="h-7 w-7 animate-pulse rounded-full bg-slate-200" />
          }
          appearance={{
            elements: {
              userButtonPopoverRootBox: {
                width: '100%',
                pointerEvents: 'auto',
                zIndex: 100,
              },
            },
          }}
        />
      </SignedIn>
    </div>
  );
}
