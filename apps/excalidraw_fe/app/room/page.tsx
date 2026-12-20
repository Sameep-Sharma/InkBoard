"use client";

import { Button } from "@repo/ui/components/button";
import { Input } from "@repo/ui/components/input";
import { useState } from "react";
import { HTTP_BACKEND } from "@/config";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function CreateRoom() {
  const [roomName, setRoomName] = useState("");
  const router = useRouter();
  async function submit() {
    const res = await axios.post(
      `${HTTP_BACKEND}/room`,
      { name: roomName },
      { headers: { Authorization: localStorage.getItem("token") ?? "" } },
    );

    router.push(`/canvas/${res.data.roomId}`);
  }
  return (
    <div className="h-screen w-screen bg-black flex items-center justify-center">
      <div className="flex flex-col gap-4">
        <Input
          placeholder="Enter Room Name"
          className="p-2 mb-4"
          type="text"
          value={roomName}
          onChange={(e) => {
            setRoomName(e.target.value);
            console.log(roomName);
          }}
        ></Input>
        <Button
          className="border-2 shadow-white/20border-2 rounded-2xl p-2 shadow-2xl shadow-white/20 cursor-pointer transition-shadow duration-500 ease-in-out hover:shadow-white/50"
          onClick={submit}
        >
          {"Create Room"}
        </Button>
      </div>
    </div>
  );
}
