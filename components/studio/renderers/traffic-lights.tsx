export function TrafficLights() {
  return (
    <div className="flex items-center gap-3">
      <span className="h-7 w-7 rounded-full bg-[oklch(0.72_0.20_25)] shadow-[0_0_0_1px_rgba(0,0,0,0.25)]" />
      <span className="h-7 w-7 rounded-full bg-[oklch(0.80_0.18_85)] shadow-[0_0_0_1px_rgba(0,0,0,0.25)]" />
      <span className="h-7 w-7 rounded-full bg-[oklch(0.74_0.20_145)] shadow-[0_0_0_1px_rgba(0,0,0,0.25)]" />
    </div>
  );
}
