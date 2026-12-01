import { cn } from "@/lib/utils";

/** White or currentColor comet-and-ball mark. The gap between ball and tail is transparent. */
export function CometMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 120" className={cn("text-white", className)} aria-hidden="true">
      <path
        fill="currentColor"
        d="M86 70c28 2 62 16 112 42-42-14-78-16-112-4 2-12 2-24 0-38z"
      />
      <path
        fill="currentColor"
        d="M78 52c14-32 52-50 128-56 2 12-14 26-34 32 32-2 64 8 86 24-36 2-70-4-96-16-6 18-2 36 12 50-26-6-48-8-68-2 6-10 4-18-28-32z"
      />
      <circle cx="46" cy="72" r="30" fill="currentColor" />
    </svg>
  );
}
