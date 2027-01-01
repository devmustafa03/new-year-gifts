import { layersAt } from "./camera";

/** The camera lands here, and the rest of the scroll holds on the lit roof. */
const LANDED = 0.84;
const STARTED = 0.05;
/** A framed fall spends this much of the scroll opening its window first. */
const OPENED = 0.15;
/** Seconds the camera takes to catch up with the scroll, which gives it some weight. */
const LAG = 0.09;
const SETTLED = 0.0004;

function startDescent(section: HTMLElement): void {
  const all = (selector: string) => [...section.querySelectorAll<HTMLElement>(selector)];
  const layers = [...section.querySelectorAll<HTMLImageElement>("[data-layer]")];
  const places = all("[data-place]");
  const [lamp] = all("[data-lamp]");
  const roof = section.querySelector<SVGElement>("[data-roof]");
  const words = section.querySelector("[data-words]");

  const start = section.hasAttribute("data-framed") ? OPENED : 0;

  let shown = 0;
  let lastFrame = 0;

  const target = () => {
    const { top, height } = section.getBoundingClientRect();
    return Math.min(1, Math.max(0, -top / (height - window.innerHeight)));
  };

  const draw = (progress: number) => {
    if (start) section.style.setProperty("--open", String(Math.min(1, progress / start)));
    const views = layersAt((progress - start) / (LANDED - start), layers.length);
    for (const [index, view] of views.entries()) {
      const layer = layers[index];
      if (!layer) continue;
      layer.style.visibility = view.opacity > 0 ? "visible" : "hidden";
      layer.style.opacity = String(view.opacity);
      layer.style.scale = String(view.scale);
    }
    const last = views.at(-1);
    if (roof && last) {
      roof.style.scale = String(last.scale);
      roof.style.opacity = String(last.opacity);
      lamp?.style.setProperty("opacity", String(1 - last.opacity));
    }
    section.toggleAttribute("data-falling", progress > start + STARTED);
    // The photo filling the screen names the place.
    const here = views.findLastIndex((view) => view.opacity > 0.5);
    for (const [index, place] of places.entries()) {
      place.toggleAttribute("data-here", index === here);
      place.toggleAttribute("data-past", index < here);
    }
  };

  const frame = (now: number) => {
    const seconds = Math.min(0.1, (now - lastFrame) / 1000);
    lastFrame = now;
    const goal = target();
    const next = shown + (goal - shown) * (1 - Math.exp(-seconds / LAG));
    const arrived = Math.abs(goal - next) < SETTLED;
    shown = arrived ? goal : next;
    draw(shown);
    if (arrived) lastFrame = 0;
    else requestAnimationFrame(frame);
  };

  const wake = () => {
    if (lastFrame !== 0) return;
    lastFrame = performance.now();
    requestAnimationFrame(frame);
  };

  /** Where the words end, so that a window below them leaves room, however low the screen is. */
  const measureWords = () => {
    const end = words?.lastElementChild?.getBoundingClientRect().bottom ?? 0;
    const top = words?.getBoundingClientRect().top ?? 0;
    section.style.setProperty("--words-end", `${end - top}px`);
  };
  if (start && words?.lastElementChild) {
    new ResizeObserver(measureWords).observe(words.lastElementChild);
  }

  // Hidden photos are only unpacked when they appear, which is too late for a fast scroller. One that
  // can't be unpacked now is tried again by the browser when it appears.
  for (const photo of layers) photo.decode().catch(() => undefined);
  shown = target();
  draw(shown);
  window.addEventListener("scroll", wake, { passive: true });
  window.addEventListener("resize", wake);
}

if (window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  document.querySelectorAll<HTMLElement>("[data-descent]").forEach(startDescent);
}
