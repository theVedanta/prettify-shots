import { Studio } from "@/components/studio/studio";

export default function Page() {
  return (
    <main className="min-h-screen min-h-[100svh]">
      <div className="relative min-h-screen min-h-[100svh]">
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -left-40 -top-56 h-full w-130 rounded-full bg-[oklch(0.78_0.12_182)]/25 blur-3xl" />
          <div className="absolute -right-56 top-24 h-full w-155 rounded-full bg-[oklch(0.78_0.14_55)]/25 blur-3xl" />
          <div className="absolute -bottom-65 left-1/2 h-full w-175 -translate-x-1/2 rounded-full bg-[oklch(0.84_0.10_160)]/18 blur-3xl" />
        </div>

        <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:py-14">
          <div className="flex items-start justify-between gap-6">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Prettify Screenshots
              </h1>
              <p className="text-muted-foreground mt-2 max-w-xl text-sm">
                Paste or drop a screenshot, wrap it in a macOS window or MacBook
                mockup, then download a clean PNG.
              </p>
            </div>
          </div>

          <div className="mt-8">
            <Studio />
          </div>
        </div>
      </div>
    </main>
  );
}
