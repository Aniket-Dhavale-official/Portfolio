import type { PointerEvent, ReactNode } from "react";

export function DepthSurface({
  children,
  className = "",
  surfaceClassName = "",
  strength = 6,
}: {
  children: ReactNode;
  className?: string;
  surfaceClassName?: string;
  strength?: number;
}) {
  function reset(element: HTMLDivElement) {
    element.removeAttribute("data-tracking");
    for (const key of ["--tilt-x", "--tilt-y", "--light-x", "--light-y"]) {
      element.style.removeProperty(key);
    }
  }

  function track(event: PointerEvent<HTMLDivElement>) {
    const surface = event.currentTarget;
    if (!surface.contains(event.target as Node) || event.pointerType !== "mouse" || !window.matchMedia("(prefers-reduced-motion: no-preference) and (any-hover: hover)").matches) {
      if (surface.hasAttribute("data-tracking")) reset(surface);
      return;
    }
    const bounds = surface.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const normalize = (value: number) => Math.max(0, Math.min(1, value));
    const x = normalize((event.clientX - bounds.left) / bounds.width);
    const y = normalize((event.clientY - bounds.top) / bounds.height);
    surface.style.setProperty("--tilt-x", `${(0.5 - y) * strength * 2}deg`);
    surface.style.setProperty("--tilt-y", `${(x - 0.5) * strength * 2}deg`);
    surface.style.setProperty("--light-x", `${x * 100}%`);
    surface.style.setProperty("--light-y", `${y * 100}%`);
    surface.setAttribute("data-tracking", "");
  }

  return (
    <div
      className={`group/depth relative min-w-0 [perspective:1100px] ${className}`}
      onPointerMove={track}
      onPointerLeave={(event) => reset(event.currentTarget)}
      onPointerCancel={(event) => reset(event.currentTarget)}
    >
      <div className={`relative h-full [transform-style:preserve-3d] motion-safe:[transform:translateY(var(--depth-lift,0px))_rotateX(var(--tilt-x,0deg))_rotateY(var(--tilt-y,0deg))] motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-data-tracking/depth:[--depth-lift:-4px] motion-safe:group-data-tracking/depth:duration-150 ${surfaceClassName}`}>
        {children}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 motion-safe:bg-[radial-gradient(ellipse_at_var(--light-x,50%)_var(--light-y,50%),#ffffff24,transparent_65%)] motion-safe:transition-opacity motion-safe:group-data-tracking/depth:opacity-100" />
      </div>
    </div>
  );
}
