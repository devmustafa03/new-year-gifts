/**
 * Brings `[data-reveal]` elements in once, as they enter the screen. An element is only hidden when it
 * is one screen below the window, so print, full-page captures and a failed script still show it all.
 */
const arriving = new IntersectionObserver(
  (entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      target.classList.remove("is-waiting");
      arriving.unobserve(target);
    }
  },
  // Everything above the screen counts too: a jump down the page can pass things without showing them.
  { rootMargin: "1000000px 0px -10% 0px" },
);

const nearing = new IntersectionObserver(
  (entries) => {
    for (const { isIntersecting, boundingClientRect, target } of entries) {
      if (!isIntersecting) continue;
      nearing.unobserve(target);
      if (boundingClientRect.top < window.innerHeight) continue;
      target.classList.add("is-waiting");
      arriving.observe(target);
    }
  },
  { rootMargin: "0px 0px 100% 0px" },
);

document.querySelectorAll("[data-reveal]").forEach((element) => nearing.observe(element));
