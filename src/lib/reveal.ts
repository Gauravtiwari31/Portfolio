import { gsap, ScrollTrigger, SplitText, prefersReducedMotion } from "./gsap";

/**
 * Reveals shared by every section.
 *
 * Two hooks:
 *   [data-split]  — headline: split to lines, masked, staggered up
 *   .rv           — anything else: fade + rise, honouring data-rv-delay
 *
 * Both are driven by IntersectionObserver rather than scroll positions
 * measured up front: filtering or opening a project row changes the page
 * height, and stale positions would leave content below it stuck invisible.
 */
export function initReveals() {
  const rv = document.querySelectorAll<HTMLElement>(".rv");
  const heads = document.querySelectorAll<HTMLElement>("[data-split]");

  if (prefersReducedMotion()) {
    gsap.set([...rv, ...heads], { opacity: 1 });
    return () => {};
  }

  const onEnter = new Map<Element, () => void>();
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        onEnter.get(e.target)?.();
      }),
    { rootMargin: "0px 0px -8% 0px" }
  );

  rv.forEach((el) => {
    el.style.transitionDelay = `${el.dataset.rvDelay ?? 0}s`;
    onEnter.set(el, () => {
      el.classList.add("is-in");
      // the stagger is for the entrance only; hovers should answer at once
      el.addEventListener("transitionend", () => (el.style.transitionDelay = ""), { once: true });
    });
    io.observe(el);
  });

  const splits = [...heads].map((el) => {
    let shown = false;
    let tween: gsap.core.Tween;
    gsap.set(el, { opacity: 1 });

    onEnter.set(el, () => {
      shown = true;
      tween?.play();
    });

    // autoSplit re-splits on resize and late font loads; returning the tween
    // from onSplit lets GSAP tear it down and rebuild it cleanly.
    const split = SplitText.create(el, {
      type: "lines",
      mask: "lines",
      linesClass: "split-line",
      autoSplit: true,
      onSplit: (self) =>
        (tween = gsap.from(self.lines, {
          yPercent: 118,
          rotate: 2,
          duration: 1.15,
          ease: "expo.out",
          stagger: 0.085,
          paused: !shown,
        })),
    });
    io.observe(el);
    return split;
  });

  return () => {
    io.disconnect();
    splits.forEach((s) => s.revert());
  };
}

/**
 * Keep the scrubbed triggers honest when the page changes height: late fonts,
 * filtered projects, an opened row.
 */
export function refreshOnResize() {
  let id = 0;
  let height = document.body.offsetHeight;
  const ro = new ResizeObserver(() => {
    if (document.body.offsetHeight === height) return;
    height = document.body.offsetHeight;
    window.clearTimeout(id);
    id = window.setTimeout(() => ScrollTrigger.refresh(), 200);
  });
  ro.observe(document.body);
  return () => {
    window.clearTimeout(id);
    ro.disconnect();
  };
}
