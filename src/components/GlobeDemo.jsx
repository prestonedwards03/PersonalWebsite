import { Globe } from "./Globe";

export function GlobeDemo() {
  return (
    <div className="relative flex w-full h-[600px] md:h-[700px] max-w-4xl mx-auto items-center justify-center overflow-hidden rounded-xl border border-dark-border bg-dark-surface-100 shadow-elevation-3">

      <Globe className="top-16" />
      <div className="pointer-events-none absolute inset-0 h-full bg-[radial-gradient(circle_at_50%_200%,rgba(100,181,246,0.15),rgba(0,0,0,0))]" />
    </div>
  );
}
