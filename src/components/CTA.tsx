const CTA = () => {
  return (
    <section id="contact" className="section-padding bg-primary">
      <div className="max-w-4xl mx-auto text-center">
        <p className="label-uppercase text-primary-foreground/60 mb-4">
          Start Your Journey
        </p>
        <div className="w-16 h-px bg-primary-foreground/30 mx-auto mb-8" />
        <h2 className="heading-section text-primary-foreground mb-6">
          Ready to Build Something Extraordinary?
        </h2>
        <p className="text-body text-primary-foreground/70 max-w-2xl mx-auto mb-10">
          Schedule a private consultation with our team. We'll discuss your
          vision, explore possibilities, and outline a path to bringing your
          dream home to life.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="tel:+15551234567"
            className="px-8 py-4 bg-parchment text-charcoal label-uppercase text-xs hover:bg-parchment/90 transition-colors duration-300"
          >
            Call (555) 123-4567
          </a>
          <a
            href="mailto:info@stoneandtimberhomes.com"
            className="px-8 py-4 border border-primary-foreground/30 text-primary-foreground label-uppercase text-xs hover:bg-primary-foreground/10 transition-colors duration-300"
          >
            Send a Message
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTA;
