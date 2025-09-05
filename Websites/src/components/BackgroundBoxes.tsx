"use client";
import React from "react";
import { Boxes } from "./ui/background-boxes";
import { cn } from "../lib/utils";

interface BackgroundBoxesProps {
  children: React.ReactNode;
  className?: string;
}

export function BackgroundBoxes({ children, className }: BackgroundBoxesProps) {
  return (
    <div className={cn("relative w-full overflow-hidden bg-white", className)}>
      <div className="absolute inset-0 w-full h-full bg-white z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
      <Boxes />
      <div className="relative z-20">
        {children}
      </div>
    </div>
  );
}