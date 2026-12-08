"use client";

import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const links = [["projects", "Work"], ["experience", "Experience"], ["about", "About"]];

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const path = usePathname();
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => { if (!header.current?.contains(e.target as Node)) setOpen(false); };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); }
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  return <header className="mast" ref={header}>
    <div className="wrap bar" onClick={e => { if ((e.target as Element).closest("a")) setOpen(false); }}>
      <Link className="mark" href="/#top" aria-label="Rajvi Zala home">
        <svg viewBox="0 0 52 32" width="43" height="30" fill="currentColor" aria-hidden="true">
          <path d="M1 2h16c13 0 14 16 4 19l6 9h-9L10 16h7c4 0 4-7 0-7H1zm0 12h7v16H1zM27 2h23v6L35 23h15v7H26v-6L41 9H27z"/>
        </svg>
      </Link>
      <div className="nav-actions">
        <a href="#contact" className="pill talk">Let’s talk <ArrowUpRight size={17}/></a>
        <button ref={toggle} className="menu-toggle" aria-expanded={open} aria-controls="navigation" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X/> : <Menu/>}
        </button>
      </div>
      <nav id="navigation" aria-label="Main" className={open ? "visible" : ""}>
        {links.map(([id, name]) => <Link key={id} href={`/#${id}`}>{name}</Link>)}
      </nav>
    </div>
  </header>;
}
