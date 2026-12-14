"use client";

import { Button } from "@repo/ui/components/button";
import { Input } from "@repo/ui/components/input";

export function AuthPage({ isSignIn }: { isSignIn: boolean }) {
  return (
    <div className="w-screen h-screen flex justify-center items-center">
      <div className="w-100 h-55 p-4 m-2 bg-white text-gray-900 rounded flex flex-col gap-3 ">
        <Input type="email" placeholder="Email" className="bg-slate-400 text-black h-12 p-2" />
        <Input type="password" placeholder="Password" className="bg-slate-400 h-12"/>
        <Button className="w-full bg-fuchsia-700 h-12 relative overflow-hidden before:content-[''] before:absolute before:inset-0 before:-translate-x-full hover:before:translate-x-full before:transition-transform before:duration-1000 before:ease-in-out before:bg-gradient-to-r before:from-transparent before:via-white/30 before:to-transparent">
          {isSignIn ? "SignIn" : "SignUp"}
        </Button>
      </div>
    </div>
  );
}
