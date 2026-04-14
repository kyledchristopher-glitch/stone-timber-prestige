import heroImage from "@/assets/hero-home.jpg";

const Hero = () => {
  return (
    <section className="relative flex h-screen min-h-[700px] items-end overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Luxury custom home at sunset with stone and timber architecture"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/45 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/88 via-charcoal/48 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl justify-center px-6 pb-20 md:px-12 md:pb-28">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <p className="label-uppercase mb-6 text-center text-parchment/70 animate-fade-up" style={{ animationDelay: "0.2s" }}>
            Custom Home Builders & Luxury Remodeling
          </p>
          <h1
            className="heading-display mb-8 text-center text-parchment animate-fade-up"
            style={{ animationDelay: "0.4s", opacity: 0 }}
          >
            Crafting Timeless Homes With Modern Precision
          </h1>
          <p
            className="text-body mx-auto mb-10 max-w-xl text-center text-parchment/80 animate-fade-up"
            style={{ animationDelay: "0.6s", opacity: 0 }}
          >
            Where old-world craftsmanship meets contemporary design. We build
            homes that become legacies.
          </p>
          <div
            className="flex flex-col justify-center gap-4 animate-fade-up sm:flex-row"
            style={{ animationDelay: "0.8s", opacity: 0 }}
          >
            <a
              href="#contact"
              className="px-8 py-4 bg-primary text-primary-foreground label-uppercase text-xs hover:bg-primary/90 transition-colors duration-300 text-center"
            >
              Begin Your Project
            </a>
            <a
              href="#portfolio"
              className="px-8 py-4 border border-parchment/30 text-parchment label-uppercase text-xs hover:bg-parchment/10 transition-colors duration-300 text-center"
            >
              View Our Work
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
