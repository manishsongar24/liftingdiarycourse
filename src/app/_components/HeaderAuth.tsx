'use client';

import { SignInButton, SignUpButton, Show, UserButton } from "@clerk/nextjs";

export default function HeaderAuth() {
  return (
    <div className="flex items-center gap-4">
      <Show when="signed-out">
        <SignInButton mode="modal"><button>Sign In</button></SignInButton>
        <SignUpButton mode="modal"><button>Sign Up</button></SignUpButton>
      </Show>
      <Show when="signed-in">
        <UserButton />
      </Show>
    </div>
  );
}
