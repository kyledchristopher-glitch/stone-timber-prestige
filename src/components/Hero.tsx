import heroImage from "@/assets/hero-home.jpg";

const Hero = () => {
  return (
    <section className="relative h-screen min-h-[700px] flex items-end overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Luxury custom home at sunset with stone and timber architecture"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/30 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 pb-20 md:pb-28">
        <div className="max-w-3xl">
          <p className="label-uppercase text-parchment/70 mb-6 animate-fade-up" style={{ animationDelay: "0.2s" }}>
            Custom Home Builders & Luxury Remodeling
          </p>
          <h1
            className="heading-display text-parchment mb-8 animate-fade-up"
            style={{ animationDelay: "0.4s", opacity: 0 }}
          >
            Crafting Timeless Homes With Modern Precision
          </h1>
          <p
            className="text-body text-parchment/80 max-w-xl mb-10 animate-fade-up"
            style={{ animationDelay: "0.6s", opacity: 0 }}
          >
            Where old-world craftsmanship meets contemporary design. We build
            homes that become legacies.
          </p>
          <div
            className="flex flex-col sm:flex-row gap-4 animate-fade-up"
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
