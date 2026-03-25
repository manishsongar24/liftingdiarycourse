'use client';

import { useAuth, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";

export default function HeaderNav() {
  const { isSignedIn } = useAuth();

  return (
    <div className="flex items-center gap-4">
      {!isSignedIn ? (
        <>
          <SignInButton>
            <button>Sign In</button>
          </SignInButton>
          <SignUpButton>
            <button>Sign Up</button>
          </SignUpButton>
        </>
      ) : (
        <UserButton />
      )}
    </div>
  );
}
