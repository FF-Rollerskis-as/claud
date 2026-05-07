import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { cn } from "../lib/cn";
import Wordmark from "./Wordmark";

const navLinks = [
  { href: "#what", label: "What it is" },
  { href: "#how", label: "How it works" },
  { href: "#agents", label: "Agents" },
  { href: "#security", label: "Security" },
  { href: "#pricing", label: "Pricing" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-white/[0.06] bg-ink-0/80 backdrop-blur-xl"
            : "bg-transparent",
        )}
      >
        <div className="container-wide flex h-16 items-center justify-between">
          <a href="#top" className="flex items-center gap-2.5">
            <Wordmark />
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-full px-4 py-2 text-sm text-fog-2 transition-colors hover:text-fog-1 hover:bg-white/[0.04]"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <Link to="/dashboard" className="btn-ghost text-fog-2">
              Sign in
            </Link>
            <a href="#pricing" className="btn-primary">
              Join waitlist
            </a>
          </div>

          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className="md:hidden rounded-full p-2 text-fog-1 hover:bg-white/[0.06]"
          >
            <Menu size={20} />
          </button>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[60] bg-ink-0/95 backdrop-blur-xl md:hidden">
          <div className="container-wide flex h-16 items-center justify-between">
            <Wordmark />
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="rounded-full p-2 text-fog-1 hover:bg-white/[0.06]"
            >
              <X size={20} />
            </button>
          </div>
          <div className="container-wide flex flex-col gap-1 py-8">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-4 text-lg text-fog-1 hover:bg-white/[0.04]"
              >
                {l.label}
              </a>
            ))}
            <div className="mt-4 flex flex-col gap-3">
              <Link to="/dashboard" className="btn-secondary justify-center">
                Open platform
              </Link>
              <a href="#pricing" className="btn-primary justify-center" onClick={() => setOpen(false)}>
                Join waitlist
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
