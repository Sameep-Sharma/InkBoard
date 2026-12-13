"use client";

import { Button } from "@repo/ui/components/button";
import { Input } from "@repo/ui/components/input";

export function AuthPage({ isSignIn }: { isSignIn: boolean }) {
  return (
    <div className="w-screen h-screen flex justify-center items-center">
      <div className="p-4 m-2 bg-white text-gray-900 rounded flex flex-col gap-3">
        <Input type="email" placeholder="Email" />
        <Input type="password" placeholder="Password" />
        <Button className="w-full">
          {isSignIn ? "SignIn" : "SignUp"}
        </Button>
      </div>
    </div>
  );
}
