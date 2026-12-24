"use client";

import { useEffect } from "react";

/** Scroll reveal, count-up, portrait tilt, card spotlight and career line. */
export function HomeMotion() {
  useEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stop = new AbortController();
    const on = { signal: stop.signal, passive: true };

    function countUp(el: HTMLElement) {
      const full = el.textContent ?? "";
      const match = full.match(/^([\d,]+)(.*)$/);
      if (!match || calm) return;
      const target = Number(match[1].replace(",", ""));
      const start = performance.now();
      const frame = (now: number) => {
        if (stop.signal.aborted) return void (el.textContent = full);
        const p = Math.min(1, Math.max(0, (now - start) / 1400));
        el.textContent =
          p < 1
            ? Math.round(target * (1 - (1 - p) ** 4)).toLocaleString("en") +
              match[2]
            : full;
        if (p < 1) requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    }

    const reveal = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("on");
          e.target
            .querySelectorAll<HTMLElement>("[data-count]")
            .forEach(countUp);
          reveal.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    document.querySelectorAll(".home .rv").forEach((el) => reveal.observe(el));

    document.querySelectorAll<HTMLElement>(".home .pc").forEach((card) =>
      card.addEventListener(
        "pointermove",
        (e) => {
          const r = card.getBoundingClientRect();
          card.style.setProperty("--x", `${e.clientX - r.left}px`);
          card.style.setProperty("--y", `${e.clientY - r.top}px`);
        },
        on
      )
    );

    const jobs = document.getElementById("jobs");
    const badge = document.getElementById("badge");
    if (!calm && jobs) {
      const draw = () => {
        const r = jobs.getBoundingClientRect();
        const p = Math.min(
          1,
          Math.max(0, (innerHeight * 0.7 - r.top) / r.height)
        );
        jobs.style.setProperty("--p", String(p));
      };
      addEventListener("scroll", () => requestAnimationFrame(draw), on);
      draw();
    }
    if (!calm && badge) {
      const clamp = (v: number, max: number) =>
        Math.max(-max, Math.min(max, v));
      document.getElementById("home")?.addEventListener(
        "pointermove",
        (e) => {
          if (e.pointerType !== "mouse") return;
          const r = badge.getBoundingClientRect();
          badge.style.setProperty(
            "--ry",
            `${clamp((e.clientX - r.left - r.width / 2) / 28, 14)}deg`
          );
          badge.style.setProperty(
            "--rx",
            `${clamp(-(e.clientY - r.top - r.height / 2) / 40, 8)}deg`
          );
        },
        on
      );
    }

    return () => {
      stop.abort();
      reveal.disconnect();
    };
  }, []);

  return null;
}
