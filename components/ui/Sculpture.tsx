"use client";

import Image from "next/image";
import { RotateCcw, MoveHorizontal } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { createKnot } from "@/lib/knot";

const initial = { pitch: 0.12, yaw: -0.25 };
type Renderer = ReturnType<typeof createKnot>;

export default function Sculpture() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const surface = useRef<HTMLButtonElement>(null);
  const reset = useRef<() => void>(() => {});
  const [ready, setReady] = useState(false);
  const [enhanced, setEnhanced] = useState(false);

  useEffect(() => {
    const el = canvas.current!,
      control = surface.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const abort = new AbortController();
    const options = { signal: abort.signal };
    let model: Renderer = null,
      visible = false,
      loading = false,
      frame = 0,
      last = 0;
    let drag: number | null = null,
      x = 0,
      y = 0,
      downX = 0,
      downY = 0,
      moved = false;
    let pitch = initial.pitch,
      yaw = initial.yaw,
      goalX = pitch,
      goalY = yaw;
    let tiltX = 0,
      tiltY = 0,
      scroll = 0,
      vx = 0,
      vy = 0,
      lastMove = 0;
    let width = 1;
    const clamp = (n: number, limit: number) =>
      Math.max(-limit, Math.min(limit, n));
    function request() {
      if (!frame && visible && !document.hidden)
        frame = requestAnimationFrame(draw);
    }
    function draw(now: number) {
      frame = 0;
      if (!visible || document.hidden) return;
      const dt = Math.min(40, Math.max(1, now - last));
      last = now;
      const ease = reduced.matches
        ? 1
        : 1 - Math.exp(-dt / (drag === null ? 100 : 35));
      if (drag === null && !reduced.matches) {
        const decay = Math.exp(-dt / 220);
        goalX += vx * 220 * (1 - decay);
        goalY += vy * 220 * (1 - decay);
        vx *= decay;
        vy *= decay;
      }
      const tx = goalX + (reduced.matches ? 0 : tiltX + scroll * 0.14);
      const ty = goalY + (reduced.matches ? 0 : tiltY + scroll * 0.55);
      pitch += (tx - pitch) * ease;
      yaw += (ty - yaw) * ease;
      if (model) model.draw(pitch, yaw);
      else {
        const dx = pitch - initial.pitch,
          dy = yaw - initial.yaw;
        control.style.setProperty("--poster-turn", `${dy * 0.55}rad`);
        control.style.setProperty("--poster-tilt", `${Math.sin(dx) * 22}deg`);
      }
      if (
        !reduced.matches &&
        (Math.abs(tx - pitch) + Math.abs(ty - yaw) > 0.0008 ||
          (drag === null && Math.abs(vx) + Math.abs(vy) > 0.00001))
      )
        request();
    }
    function resize() {
      width = Math.max(1, control.clientWidth);
      const pixels = Math.min(
        1200,
        Math.round(width * Math.min(devicePixelRatio, 2)),
      );
      if (el.width !== pixels || el.height !== pixels)
        el.width = el.height = pixels;
      request();
    }
    async function init() {
      if (loading || model) return;
      loading = true;
      try {
        const { createKnot } = await import("@/lib/knot");
        if (abort.signal.aborted) return;
        model = createKnot(el);
        if (model) {
          resize();
          model.draw(pitch, yaw);
          setReady(true);
        }
      } catch {
        /* The poster remains interactive when graphics are unavailable. */
      } finally {
        loading = false;
      }
    }
    function onScroll() {
      if (!visible || reduced.matches) return;
      scroll = Math.min(
        1,
        Math.max(0, (-control.getBoundingClientRect().top + 75) / width),
      );
      request();
    }
    function stop() {
      vx = vy = tiltX = tiltY = 0;
    }
    reset.current = () => {
      stop();
      goalX = initial.pitch;
      goalY = initial.yaw;
      request();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        void init();
        onScroll();
        request();
      } else stop();
    });
    observer.observe(control);
    const size = new ResizeObserver(resize);
    size.observe(control);
    window.addEventListener("scroll", onScroll, { passive: true, ...options });
    document.addEventListener("visibilitychange", request, options);
    reduced.addEventListener(
      "change",
      () => {
        stop();
        onScroll();
        request();
      },
      options,
    );
    el.addEventListener(
      "webglcontextlost",
      (e) => {
        e.preventDefault();
        model = null;
        setReady(false);
      },
      options,
    );
    el.addEventListener("webglcontextrestored", () => void init(), options);
    control.addEventListener(
      "pointerdown",
      (e) => {
        if (!e.isPrimary || e.button !== 0) return;
        drag = e.pointerId;
        stop();
        moved = false;
        x = downX = e.clientX;
        y = downY = e.clientY;
        lastMove = e.timeStamp;
        control.setPointerCapture(drag);
      },
      options,
    );
    control.addEventListener(
      "pointermove",
      (e) => {
        if (drag === e.pointerId) {
          if (!moved && Math.hypot(e.clientX - downX, e.clientY - downY) < 5)
            return;
          moved = true;
          const dx = (-(e.clientY - y) * 4) / width,
            dy = (-(e.clientX - x) * 5) / width;
          const dt = Math.max(10, e.timeStamp - lastMove);
          vx = clamp(dx / dt, 0.004);
          vy = clamp(dy / dt, 0.005);
          goalX += dx;
          goalY += dy;
          x = e.clientX;
          y = e.clientY;
          lastMove = e.timeStamp;
          request();
        } else if (
          drag === null &&
          e.pointerType === "mouse" &&
          !reduced.matches
        ) {
          const rect = control.getBoundingClientRect();
          tiltX = (0.5 - (e.clientY - rect.top) / width) * 0.18;
          tiltY = (0.5 - (e.clientX - rect.left) / width) * 0.24;
          request();
        }
      },
      options,
    );
    control.addEventListener(
      "lostpointercapture",
      (e) => {
        if (e.pointerId !== drag) return;
        drag = null;
        if (e.timeStamp - lastMove > 80 || reduced.matches) stop();
        request();
      },
      options,
    );
    control.addEventListener("pointercancel", stop, options);
    control.addEventListener(
      "pointerleave",
      () => {
        tiltX = tiltY = 0;
        request();
      },
      options,
    );
    control.addEventListener(
      "click",
      (e) => {
        if (e.detail && moved) return;
        stop();
        goalY -= Math.PI / 3;
        request();
      },
      options,
    );
    control.addEventListener(
      "keydown",
      (e) => {
        const step = Math.PI / 10;
        switch (e.key) {
          case "ArrowLeft":
            goalY += step;
            break;
          case "ArrowRight":
            goalY -= step;
            break;
          case "ArrowUp":
            goalX += step;
            break;
          case "ArrowDown":
            goalX -= step;
            break;
          case "Home":
            reset.current();
            break;
          default:
            return;
        }
        e.preventDefault();
        stop();
        request();
      },
      options,
    );
    setEnhanced(true);
    return () => {
      abort.abort();
      observer.disconnect();
      size.disconnect();
      cancelAnimationFrame(frame);
      model?.dispose();
    };
  }, []);

  return (
    <figure className="sculpture">
      <button
        ref={surface}
        type="button"
        disabled={!enhanced}
        className={ready ? "orbit rendered" : "orbit"}
        aria-label="Rotate sculpture"
        aria-describedby="orbit-help"
        aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown Home"
      >
        <Image
          src="/flux.webp"
          alt=""
          width={1254}
          height={1254}
          priority
          unoptimized
          draggable={false}
        />
        <canvas ref={canvas} aria-hidden="true" />
      </button>
      <figcaption style={{ visibility: enhanced ? "visible" : "hidden" }}>
        <MoveHorizontal size={15} aria-hidden="true" /> Drag to rotate
        <span className="sr-only" id="orbit-help">
          Drag sideways, tap, or use the arrow keys to rotate. Press Home to
          reset.
        </span>
        <button
          type="button"
          onClick={() => reset.current()}
          aria-label="Reset sculpture"
          title="Reset sculpture"
        >
          <RotateCcw size={15} />
        </button>
      </figcaption>
    </figure>
  );
}
