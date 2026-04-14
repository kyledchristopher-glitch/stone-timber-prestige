import { useState, useEffect } from "react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = ["Portfolio", "Services", "Process", "About", "Contact"];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md shadow-sm py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <a href="#" className="flex flex-col">
          <span className={`font-serif text-xl md:text-2xl font-semibold tracking-tight transition-colors duration-300 ${
            scrolled ? "text-foreground" : "text-white"
          }`}>
            Stone & Timber
          </span>
          <span className={`label-uppercase text-[10px] tracking-[0.3em] transition-colors duration-300 ${
            scrolled ? "text-muted-foreground" : "text-white/80"
          }`}>
            Homes
          </span>
        </a>

        <div className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className={`label-uppercase transition-colors duration-300 ${
                scrolled ? "text-muted-foreground hover:text-foreground" : "text-white/90 hover:text-white"
              }`}
            >
              {link}
            </a>
          ))}
          <a
            href="#contact"
            className="ml-4 px-6 py-3 bg-primary text-primary-foreground label-uppercase text-xs hover:bg-primary/90 transition-colors duration-300"
          >
            Schedule Consultation
          </a>
        </div>

        <button
          className={`md:hidden transition-colors duration-300 ${scrolled ? "text-foreground" : "text-white"}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <div className="flex flex-col gap-1.5">
            <span className={`w-6 h-px transition-all duration-300 ${scrolled ? "bg-foreground" : "bg-white"} ${mobileOpen ? "rotate-45 translate-y-[4px]" : ""}`} />
            <span className={`w-6 h-px transition-all duration-300 ${scrolled ? "bg-foreground" : "bg-white"} ${mobileOpen ? "opacity-0" : ""}`} />
            <span className={`w-6 h-px transition-all duration-300 ${scrolled ? "bg-foreground" : "bg-white"} ${mobileOpen ? "-rotate-45 -translate-y-[4px]" : ""}`} />
          </div>
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-background/98 backdrop-blur-md border-t border-border animate-fade-in">
          <div className="px-6 py-8 flex flex-col gap-6">
            {links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="label-uppercase text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link}
              </a>
            ))}
            <a
              href="#contact"
              className="px-6 py-3 bg-primary text-primary-foreground label-uppercase text-xs text-center"
              onClick={() => setMobileOpen(false)}
            >
              Schedule Consultation
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
