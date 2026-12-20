"use client";

import { useState } from "react"; // CHANGED
import { useRouter } from "next/navigation"; // CHANGED
import { Button } from "@repo/ui/components/button";
import { Input } from "@repo/ui/components/input";
import axios from "axios";
import { HTTP_BACKEND } from "@/config";

export function AuthPage({ isSignIn }: { isSignIn: boolean }) {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  async function submit() {
    setError("");
    try {
      if (isSignIn) {
        const res = await axios.post(`${HTTP_BACKEND}/signin`, {
          username,
          password,
        });
        localStorage.setItem("token", res.data.token);
        router.push("/room");
      } else {
        await axios.post(`${HTTP_BACKEND}/signup`, {
          username,
          email,
          password,
          name,
        });
        router.push("/signin");
      }
    } catch (err: any) {
      setError(err.response?.data?.message ?? "Something went wrong");
    }
  }

  return (
    <div className="w-screen h-screen flex justify-center items-center ">
      <div className="w-100 h-100 p-4 m-2 bg-white text-gray-900 rounded flex flex-col gap-3 ">
        {/* CHANGED: type="text" (username/name aren't valid input types), plus value/onChange */}
        <Input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} className="bg-slate-400 text-black h-12 p-2" />
        {/* CHANGED: email and name only show on sign up, since /signin doesn't use them */}
        {!isSignIn && (
          <Input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="bg-slate-400 text-black h-12 p-2" />
        )}
        <Input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="bg-slate-400 h-12" />
        {!isSignIn && (
          <Input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} className="bg-slate-400 h-12" />
        )}
        {error && <p className="text-sm text-red-600">{error}</p>}
        <Button className="w-full bg-fuchsia-700 h-12 relative overflow-hidden before:content-[''] before:absolute before:inset-0 before:-translate-x-full hover:before:translate-x-full before:transition-transform before:duration-1000 before:ease-in-out before:bg-gradient-to-r before:from-transparent before:via-white/30 before:to-transparent" onClick={submit}>
          {isSignIn ? "SignIn" : "SignUp"}
        </Button>
      </div>
    </div>
  );
}