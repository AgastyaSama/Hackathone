import { cn } from "../lib/utils";

interface DotBackgroundProps {
  children: React.ReactNode;
  className?: string;
}

export function DotBackground({ children, className }: DotBackgroundProps) {
  return (
    <div className={cn("relative min-h-screen overflow-hidden bg-white", className)}>
      {/* Dot pattern background */}
      <div className="absolute inset-0 bg-dot-thick-neutral-300" />
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}