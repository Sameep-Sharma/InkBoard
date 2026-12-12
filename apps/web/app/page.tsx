"use client"

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";


export default function Home() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState<string | null>(null);
  const [roomId,setRoomId] = useState("");
  const [error, setError] = useState("");
  const [signingIn, setSigningIn] = useState(false);
  const router = useRouter()

  useEffect(() => {
    setToken(localStorage.getItem("token"));
  }, []);

  async function handleSignIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSigningIn(true);

    try {
      const response = await fetch("/api/signin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });
      const data: { token?: string; message?: string } = await response.json();

      if (!response.ok || !data.token) {
        throw new Error(data.message ?? "Sign in failed.");
      }

      localStorage.setItem("token", data.token);
      setToken(data.token);
    } catch (signInError) {
      setError(
        signInError instanceof Error
          ? signInError.message
          : "Unable to sign in.",
      );
    } finally {
      setSigningIn(false);
    }
  }

  return (
    <div style={{
      display:"flex",
      justifyContent:"center",
      alignItems:"center",
      height:"100vh",
      width:"100vw"
    }}>
      {token ? (
        <div>
          <input
            style={{ padding: 12, marginRight: 12 }}
            value={roomId}
            type="text"
            placeholder="room name"
            onChange={(e) => setRoomId(e.target.value)}
          />
          <button
            style={{ padding: 12 }}
            disabled={!roomId.trim()}
            onClick={() => router.push(`/room/${roomId.trim()}`)}
          >
            Connect
          </button>
          <button
            style={{ padding: 12, marginLeft: 12 }}
            onClick={() => {
              localStorage.removeItem("token");
              setToken(null);
            }}
          >
            Sign out
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSignIn}
          style={{ display: "grid", gap: 12, width: 280 }}
        >
          <input
            style={{ padding: 12 }}
            value={username}
            type="text"
            placeholder="Username"
            autoComplete="username"
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            style={{ padding: 12 }}
            value={password}
            type="password"
            placeholder="Password"
            autoComplete="current-password"
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button style={{ padding: 12 }} type="submit" disabled={signingIn}>
            {signingIn ? "Signing in..." : "Sign in"}
          </button>
          {error && <p role="alert">{error}</p>}
        </form>
      )}
    </div>
  );
}
