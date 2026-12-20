"use client";
import React, { useState } from "react";
import {
  ArrowRight,
  Circle,
  Eraser,
  Folder,
  Hand,
  Maximize2,
  Minus,
  MousePointer2,
  PenTool,
  Pencil,
  Play,
  Plus,
  Sparkles,
  Square,
  Star,
  Type,
  Users,
  Wand2,
} from "lucide-react";

import { Button } from "@repo/ui/components/button";
import { useRouter } from "next/navigation";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@repo/ui/components/dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@repo/ui/components/tooltip";

export default function InkBoardLandingPage() {
  const [activeTool, setActiveTool] = useState("pencil");
  const [activeColor, setActiveColor] = useState("#8B5CF6");
  const [zoom, setZoom] = useState(100);
  const router = useRouter();
  return (
    <TooltipProvider delay={150}>
      <div
        className="relative min-h-screen overflow-x-hidden bg-[#09090D] text-zinc-100 selection:bg-violet-600/40 selection:text-white"
        style={{ fontFamily: "var(--font-outfit)" }}
      >
        {/* Subtle Dot Grid Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(rgba(161, 161, 170, 0.14) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Ambient Hero Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-16 left-1/2 z-0 h-[440px] w-[820px] -translate-x-1/2 rounded-full bg-violet-600/15 blur-[130px]"
        />

        {/* Navigation Header */}
        <header className="relative z-20 mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          <a href="#" className="flex items-center gap-2.5 group">
            <span className="text-3xl font-bold tracking-tight text-white">
              InkBoard
            </span>
          </a>

          <div className="flex items-center gap-3">
            <Button
              size="lg"
              variant="outline"
              className="relative cursor-pointer overflow-hidden rounded-lg border bg-black px-6 py-2 text-white before:pointer-events-none before:absolute before:inset-0 before:-translate-x-full before:-skew-x-12 before:bg-linear-to-r before:from-transparent before:via-white/30 before:to-transparent before:transition-transform before:duration-1000 before:ease-in-out hover:before:translate-x-full"
              onClick={() => {
                router.push("/join-room");
              }}
            >
              Join a Room
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="relative cursor-pointer overflow-hidden rounded-lg border bg-black px-6 py-2 text-white before:pointer-events-none before:absolute before:inset-0 before:-translate-x-full before:-skew-x-12 before:bg-linear-to-r before:from-transparent before:via-white/30 before:to-transparent before:transition-transform before:duration-1000 before:ease-in-out hover:before:translate-x-full"
              onClick={() => {
                router.push("/signin");
              }}
            >
              Sign Up
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="relative cursor-pointer overflow-hidden rounded-lg border bg-black px-6 py-2 text-white before:pointer-events-none before:absolute before:inset-0 before:-translate-x-full before:-skew-x-12 before:bg-linear-to-r before:from-transparent before:via-white/30 before:to-transparent before:transition-transform before:duration-1000 before:ease-in-out hover:before:translate-x-full"
              onClick={() => {
                router.push("/signin");
              }}
            >
              Sign in
            </Button>
          </div>
        </header>

        {/* Hero Section */}
        <main className="relative z-10 mx-auto max-w-7xl px-6 pt-10 pb-20">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-[54px] md:leading-[1.12]">
              <span className="mt-1 block bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent">
                Draw, diagram, and brainstorm together in real-time.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              An infinite collaborative canvas built for visual thinking. Sketch
              wireframes, map architectures, and scribble ideas with zero
              friction and sub-10ms multiplayer latency.
            </p>
            <br />
            <br />

            {/* Hero CTAs */}
            <div className="mt-2 flex flex-wrap items-center justify-center gap-3.5">
              <Button
                size="lg"
                className="relative h-12 w-56 overflow-hidden bg-violet-600 px-6 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 transition-colors hover:bg-violet-500 before:pointer-events-none before:absolute before:inset-0 before:-translate-x-full before:-skew-x-12 before:bg-gradient-to-r before:from-transparent before:via-white/30 before:to-transparent before:transition-transform before:duration-1000 before:ease-in-out hover:before:translate-x-full
"
                onClick={() => {
                  router.push("/canvas");
                }}
              >
                <span className="flex items-center justify-center gap-2 leading-none">
                  <Pencil className="h-4 w-4 shrink-0" />
                  <span>Start Drawing Free</span>
                </span>
              </Button>

              <Dialog>
                <DialogTrigger />
                <DialogContent className="border-zinc-800 bg-zinc-950 text-zinc-100 sm:max-w-xl">
                  <DialogHeader>
                    <DialogTitle>
                      InkBoard 2.0 Interactive Walkthrough
                    </DialogTitle>
                    <DialogDescription className="text-zinc-400">
                      See how teams sketch wireframes, convert rough doodles to
                      crisp vectors, and collaborate in real time.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="flex aspect-video items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/80">
                    <div className="text-center">
                      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-violet-600/20 text-violet-400">
                        <Play className="h-5 w-5 fill-current" />
                      </div>
                      <p className="text-sm font-medium text-zinc-200">
                        2:04 Product Tour Ready
                      </p>
                      <p className="mt-1 text-xs text-zinc-500">
                        60fps infinite canvas • CRDT multiplayer sync
                      </p>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </main>
      </div>
    </TooltipProvider>
  );
}
