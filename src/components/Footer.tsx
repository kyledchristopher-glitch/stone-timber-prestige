const Footer = () => {
  return (
    <footer className="bg-charcoal px-6 md:px-12 lg:px-24 py-16 md:py-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <div className="mb-6">
              <span className="font-serif text-2xl font-semibold text-parchment">
                Stone & Timber
              </span>
              <span className="block label-uppercase text-parchment/40 text-[10px] tracking-[0.3em] mt-1">
                Homes
              </span>
            </div>
            <p className="font-sans text-sm text-parchment/50 leading-relaxed max-w-sm font-light">
              Crafting timeless homes with modern precision. Serving discerning
              homeowners with custom builds, renovations, and luxury additions
              for over two decades.
            </p>
          </div>
          <div>
            <h4 className="label-uppercase text-parchment/60 mb-6 text-xs">
              Services
            </h4>
            <ul className="space-y-3">
              {["Custom Homes", "Major Renovations", "Luxury Additions", "Design-Build"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#services"
                      className="font-sans text-sm text-parchment/40 hover:text-parchment transition-colors duration-300 font-light"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>
          <div>
            <h4 className="label-uppercase text-parchment/60 mb-6 text-xs">
              Contact
            </h4>
            <ul className="space-y-3 font-sans text-sm text-parchment/40 font-light">
              <li>(555) 123-4567</li>
              <li>info@stoneandtimberhomes.com</li>
              <li>
                123 Heritage Lane
                <br />
                Asheville, NC 28801
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-parchment/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-sans text-xs text-parchment/30">
            © {new Date().getFullYear()} Stone & Timber Homes. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service"].map((link) => (
              <a
                key={link}
                href="#"
                className="font-sans text-xs text-parchment/30 hover:text-parchment/50 transition-colors duration-300"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
