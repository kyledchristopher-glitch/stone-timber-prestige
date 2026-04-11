import craftsmanshipImage from "@/assets/craftsmanship.jpg";

const About = () => {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div>
            <p className="label-uppercase text-primary mb-4">Our Philosophy</p>
            <div className="divider-line mb-8" />
            <h2 className="heading-section text-foreground mb-8">
              Built on a Foundation of Integrity & Craftsmanship
            </h2>
            <p className="text-body text-muted-foreground mb-6">
              For over two decades, Stone & Timber Homes has been the trusted
              partner for discerning homeowners who demand nothing less than
              exceptional quality. Every project we undertake is a testament to
              our unwavering commitment to craftsmanship.
            </p>
            <p className="text-body text-muted-foreground mb-10">
              We believe that a truly great home is more than materials and
              blueprints — it's a reflection of the people who live in it. Our
              design-build approach ensures that every detail, from foundation to
              finish, is executed with precision and care.
            </p>
            <div className="grid grid-cols-3 gap-8">
              {[
                { number: "200+", label: "Projects Completed" },
                { number: "22", label: "Years of Excellence" },
                { number: "100%", label: "Client Satisfaction" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-3xl md:text-4xl font-medium text-primary mb-1">
                    {stat.number}
                  </p>
                  <p className="text-xs text-muted-foreground font-sans uppercase tracking-wider">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img
              src={craftsmanshipImage}
              alt="Master craftsman working on timber framing"
              className="w-full h-[500px] lg:h-[600px] object-cover"
              loading="lazy"
              width={1200}
              height={800}
            />
            <div className="absolute -bottom-6 -left-6 w-48 h-48 border border-primary/20 hidden lg:block" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
