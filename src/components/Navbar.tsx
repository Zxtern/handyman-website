
import { useState, useEffect } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);

      for (const link of [...NAV_LINKS].reverse()) {
        const section = document.querySelector(link.href);

        if (section && section.getBoundingClientRect().top <= 100) {
          setActiveSection(link.href.slice(1));
          break;
        }
      }
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      aria-label="Main navigation"
      className={`fixed top-0 left-0 right-0 z-50
        backdrop-blur-[12px] transition-all duration-300 border-b
        ${
          scrollY > 60
            ? "bg-navbar/97 border-primary/20"
            : "bg-navbar/60 border-transparent"
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">

        {/* Business logo */}
        <a href="#home" className="flex items-center gap-2">
          {/* Original WrenchIcon will be added later */}

          <span className="font-heading tracking-[0.08em] text-[1.2rem] font-bold">
            APEX <span className="text-primary">HANDYMAN</span>
          </span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={
                activeSection === link.href.slice(1)
                  ? "location"
                  : undefined
              }
              className={`nav-link font-heading text-[0.85rem]
                font-medium tracking-[0.06em] pb-0.5
                transition-colors duration-200
                ${
                  activeSection === link.href.slice(1)
                    ? "active text-primary"
                    : "text-heading"
                }`}
            >
              {link.label}
            </a>
          ))}

          <a
            href="#quote"
            className="bg-primary text-navbar font-heading
              tracking-[0.08em] text-[0.85rem] font-semibold
              px-5 py-2 transition-all duration-200
              hover:scale-105 active:scale-95"
          >
            GET A QUOTE
          </a>
        </div>

        {/* Mobile hamburger button */}
        <button
          type="button"
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <span
            className={`block w-6 h-0.5 bg-primary
              transition-all duration-300
              ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
          />

          <span
            className={`block w-6 h-0.5 bg-primary
              transition-all duration-300
              ${menuOpen ? "opacity-0" : "opacity-100"}`}
          />

          <span
            className={`block w-6 h-0.5 bg-primary
              transition-all duration-300
              ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden px-6 pb-6 flex flex-col gap-4
            bg-navbar/98 border-t border-primary/20"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-heading tracking-[0.06em]
                text-heading text-base py-2 border-b border-border"
            >
              {link.label}
            </a>
          ))}

          <a
            href="#quote"
            onClick={() => setMenuOpen(false)}
            className="mt-2 px-5 py-3 text-center font-semibold
              font-heading tracking-[0.08em] bg-primary text-navbar"
          >
            GET A QUOTE
          </a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
