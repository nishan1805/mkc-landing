"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { formAnchor, nav } from "../lib/content";

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <div className="header-inner">
        <Link className="brand" href="/">
          <Image src="/assets/logo-header.webp" width={289} height={43} alt="Major Kalshi Classes — India's No.1 Institute" />
        </Link>
        <button ref={toggle} type="button" className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
        <nav id="main-nav" aria-label="Main navigation" className={open ? "is-open" : ""}>
          {nav.map(([label, id]) => <a href={`/#${id}`} key={id} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
        <a className="button header-cta" href={`/${formAnchor}`} onClick={() => setOpen(false)}>Get Details</a>
      </div>
    </header>
  );
}
