"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig as site } from "@/data/site";
export function Logo() {
  return (
    <a href="#home" className="logo" aria-label={site.name + " home"}>
      <svg
        width="46"
        height="36"
        viewBox="0 0 52 41"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M4 36V6l22 23L48 6v30M4 6l22 13L48 6"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path
          d="M12 35V24l14 14 14-14v11"
          stroke="#809cff"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
      {site.shortName}
    </a>
  );
}
export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const sections = site.nav.map((n) => document.getElementById(n.id));
    function update() {
      let focused = "home";
      for (const s of sections)
        if (s && s.getBoundingClientRect().top <= window.innerHeight * 0.32)
          focused = s.id;
      if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 4
      )
        focused = "contact";
      setActive(focused);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    const outside = (e: Event) => {
      if (e.target instanceof Element && !e.target.closest("header"))
        setOpen(false);
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);
  return (
    <header>
      <div
        className="wrap topbar"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) setOpen(false);
        }}
      >
        <Logo />
        <button
          ref={trigger}
          className="menu"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="nav"
          aria-label={open ? "Close navigation" : "Open navigation"}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="nav" aria-label="Main" className={open ? "open" : ""}>
          {site.nav.map((n) => (
            <a
              key={n.id}
              href={"#" + n.id}
              aria-current={active === n.id ? "location" : undefined}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <a className="button dark talk" href="#contact">
          Let’s talk <ArrowUpRight size={18} />
        </a>
      </div>
    </header>
  );
}
