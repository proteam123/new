import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, Menu, Mic, Moon, Sun, X } from "lucide-react";
import { Link } from "wouter";
import { useTheme } from "@/contexts/ThemeContext";
import { CONTACT_INFO, PORTFOLIO_OWNER } from "@/data/portfolioData";

const NAV_ITEMS = [
  { id: "hero", href: "#hero", label: "OVERVIEW" },
  { id: "about", href: "#about", label: "ABOUT" },
  { id: "experience", href: "#experience", label: "EXPERIENCE" },
  { id: "projects", href: "#projects", label: "PROJECTS" },
  { id: "skills", href: "#skills", label: "SKILLS" },
  { id: "contact", href: "#contact", label: "CONTACT" },
];

export default function Header() {
  const { theme, setTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState("hero");

  const isDark = theme === "dark";

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-20% 0px -60% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header
        data-purpose="site-navigation"
        className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/85 backdrop-blur-md transition-colors duration-300"
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-3.5 md:px-14">
          {/* Signature Brand Lockup */}
          <Link href="/" className="group flex items-center gap-2.5 text-foreground">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground font-mono text-xs font-bold text-background transition-transform duration-200 group-hover:scale-105">
              MM
            </span>
            <div className="hidden flex-col leading-none sm:flex">
              <span className="text-sm font-extrabold tracking-tight">MISHAL.AI</span>
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
                AI &amp; DATA SCIENCE
              </span>
            </div>
          </Link>

          {/* Center Architectural Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 rounded-full border border-border bg-card/90 p-1 text-[11px] font-semibold tracking-wider text-muted-foreground shadow-sm lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`whitespace-nowrap rounded-full px-4 py-1.5 transition ${
                    active
                      ? "bg-accent text-accent-foreground shadow-sm"
                      : "hover:text-foreground"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-1.5">
            <a
              href="#voice-stage"
              className="hidden items-center gap-1.5 rounded-full border border-accent/35 bg-accent/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-accent transition hover:bg-accent hover:text-accent-foreground sm:inline-flex"
            >
              <Mic className="h-3 w-3" />
              <span>Voice AI</span>
            </a>

            <div className="flex items-center gap-1 rounded-full border border-border bg-card/90 p-1 shadow-sm">
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className="flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground transition hover:bg-secondary hover:text-foreground"
              >
                <Linkedin className="h-3.5 w-3.5" />
              </a>
              <a
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground transition hover:bg-secondary hover:text-foreground"
              >
                <Github className="h-3.5 w-3.5" />
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                aria-label="Email"
                title={CONTACT_INFO.email}
                className="hidden h-7 w-7 items-center justify-center rounded-full text-muted-foreground transition hover:bg-secondary hover:text-foreground sm:flex"
              >
                <Mail className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => setTheme(isDark ? "light" : "dark")}
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                title={isDark ? "Light mode" : "Dark mode"}
                className="flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground transition hover:bg-secondary hover:text-foreground"
              >
                {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                className="flex h-7 w-7 items-center justify-center rounded-full text-foreground transition hover:bg-secondary lg:hidden"
              >
                <Menu className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      <div
        className={`fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileOpen(false)}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className={`flex h-full w-4/5 max-w-sm flex-col justify-between bg-card p-8 text-card-foreground shadow-2xl transition-transform duration-300 ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div>
            <div className="flex items-center justify-between border-b border-border pb-6">
              <span className="text-lg font-extrabold tracking-tight">MISHAL.AI</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground hover:border-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav className="mt-8 flex flex-col gap-3 text-base font-bold tracking-wider">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-border/60 py-2.5 text-foreground transition hover:text-accent"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="border-t border-border pt-6">
            <p className="mb-1 text-xs font-bold uppercase tracking-widest text-muted-foreground">
              {PORTFOLIO_OWNER.name}
            </p>
            <p className="text-xs text-muted-foreground">{PORTFOLIO_OWNER.statusBadge}</p>
          </div>
        </div>
      </div>
    </>
  );
}
