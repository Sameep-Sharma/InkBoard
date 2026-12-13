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

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@repo/ui/components/avatar";
import { Badge } from "@repo/ui/components/badge";
import { Button } from "@repo/ui/components/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@repo/ui/components/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@repo/ui/components/dialog";
import { Separator } from "@repo/ui/components/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@repo/ui/components/tooltip";

const FEATURES = [
  {
    icon: Users,
    title: "Real-time Multiplayer",
    description: "Draw together with 10ms latency and live cursor presence.",
  },
  {
    icon: Maximize2,
    title: "Infinite Vector Canvas",
    description:
      "Zoom, pan, and sketch without boundaries. Crisp vector exports.",
  },
  {
    icon: PenTool,
    title: "Smart Hand-Drawn Feel",
    description:
      "Toggle between precise CAD vectors and natural organic sketching.",
  },
  {
    icon: Folder,
    title: "Team Workspaces",
    description:
      "Organize boards, share links, and keep project assets in one place.",
  },
];

const TOOLBAR_ITEMS = [
  { id: "select", label: "Select (V)", icon: MousePointer2 },
  { id: "pencil", label: "Sketch Pencil (P)", icon: Pencil },
  { id: "pen", label: "Vector Pen (B)", icon: PenTool },
  { id: "eraser", label: "Eraser (E)", icon: Eraser },
  { id: "hand", label: "Pan Canvas (H)", icon: Hand },
  { id: "rect", label: "Rectangle (R)", icon: Square },
  { id: "circle", label: "Ellipse (O)", icon: Circle },
  { id: "arrow", label: "Connector (A)", icon: ArrowRight },
  { id: "text", label: "Text (T)", icon: Type },
  { id: "magic", label: "Beautify Sketch (M)", icon: Wand2 },
];

export default function InkBoardLandingPage() {
  const [activeTool, setActiveTool] = useState("pencil");
  const [activeColor, setActiveColor] = useState("#8B5CF6");
  const [zoom, setZoom] = useState(100);

  return (
    <TooltipProvider delay={150}>
      <div className="relative min-h-screen overflow-x-hidden bg-[#09090D] text-zinc-100 selection:bg-violet-600/40 selection:text-white">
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
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 shadow-md shadow-violet-600/30 transition-transform group-hover:scale-105">
              <PenTool className="h-6 w-6 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight text-white">
              InkBoard
            </span>
          </a>

          <div className="flex items-center gap-3">
            <Button
              size="lg"
              variant="ghost"
              className="h-12 px-6 text-base border border-zinc-800 bg-zinc-900/60 text-zinc-200 hover:bg-zinc-800 hover:text-white"
            >
              Sign In
            </Button>
           
          </div>
        </header>

        {/* Hero Section */}
        <main className="relative z-10 mx-auto max-w-7xl px-6 pt-10 pb-20">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-[54px] md:leading-[1.12]">
              Where teams think in ink.
              <span className="mt-1 block bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent">
                Draw, diagram, and brainstorm together in real-time.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              An infinite collaborative canvas built for visual thinking. Sketch
              wireframes, map architectures, and scribble ideas with zero
              friction and sub-10ms multiplayer latency.
              <br />
              <br />
              <br />
              <br />
              <br />
            </p>

            {/* Hero CTAs */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <Button
                size="lg"
                className="relative overflow-hidden h-11 bg-violet-600 px-6 text-sm font-medium text-white shadow-lg shadow-violet-600/30 transition-colors hover:bg-violet-500 before:pointer-events-none before:absolute before:inset-0 before:-translate-x-full before:-skew-x-12 before:bg-gradient-to-r before:from-transparent before:via-white/30 before:to-transparent before:transition-transform before:duration-1000 before:ease-in-out hover:before:translate-x-full
"
              >
                <Pencil className="mr-2 h-4 w-4 " />
                Start Drawing Free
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
