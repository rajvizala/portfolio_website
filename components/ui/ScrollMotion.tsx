"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Only animate on entry. Returning to a section, jumping to an anchor, and
// keyboard navigation must never leave the reader waiting for content.
export default function ScrollMotion() {
  const path = usePathname();
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const played = new WeakSet<Element>();
    const running = new Set<Animation>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          if (
            reduced.matches ||
            played.has(target) ||
            target.matches(":focus-within")
          )
            continue;
          played.add(target);
          const mobile = window.innerWidth < 761;
          const card = target.matches(".project");
          const delay =
            card && !mobile && target.matches(":nth-child(even)") ? 90 : 0;
          const distance = mobile ? 16 : card ? 40 : 26;
          const animation = target.animate(
            [
              {
                opacity: 0.16,
                transform: `translate3d(0,${distance}px,0) scale(${card ? 0.985 : 1})`,
              },
              { opacity: 1, transform: "translate3d(0,0,0) scale(1)" },
            ],
            {
              duration: mobile ? 540 : 780,
              delay,
              fill: "backwards",
              easing: "cubic-bezier(.16,1,.3,1)",
            },
          );
          running.add(animation);
          animation.onfinish = () => running.delete(animation);
        }
      },
      { rootMargin: "0px 0px -3% 0px" },
    );
    const selectors =
      ".section-head,.project,.background-grid > h2,.career-row,.about-intro,.study-list,.background-skills,.source-intro,.contact > h2,.contact > .email,.case-body section,.next-project";
    document.querySelectorAll(selectors).forEach((el) => {
      if (el.getBoundingClientRect().top >= window.innerHeight * 0.94)
        observer.observe(el);
    });
    const finish = () => {
      running.forEach((a) => a.cancel());
      running.clear();
    };
    reduced.addEventListener("change", finish);
    document.addEventListener("focusin", finish);
    return () => {
      observer.disconnect();
      finish();
      reduced.removeEventListener("change", finish);
      document.removeEventListener("focusin", finish);
    };
  }, [path]);
  return null;
}
