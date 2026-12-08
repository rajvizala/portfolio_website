"use client";

import Image from "next/image";
import { useRef } from "react";

export default function Sculpture() {
  const art = useRef<HTMLDivElement>(null);
  return <div className="sculpture" aria-hidden="true" onPointerMove={e => {
    if (e.pointerType !== "mouse" || !art.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    art.current.style.transform = `perspective(850px) rotateX(${-12*y}deg) rotateY(${14*x}deg) rotateZ(${4*x}deg)`;
  }} onPointerLeave={() => art.current?.style.removeProperty("transform")}>
    <div ref={art}><Image src="/flux.webp" alt="" width={1254} height={1254} priority unoptimized draggable={false}/></div>
  </div>;
}
