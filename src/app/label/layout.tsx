import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "EGGIM 라벨링",
  description: "내시경 위치·Kimura-Takemoto·EGGIM 다중전문가 라벨링",
};

// Allow pinch-zoom on mobile (root layout disables it for the schedule app) so
// labelers can inspect mucosal detail on a phone.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function LabelLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">{children}</div>
  );
}
