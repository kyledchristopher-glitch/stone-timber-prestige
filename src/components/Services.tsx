import { Home, Hammer, PlusSquare, Compass } from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Custom Homes",
    description:
      "From initial concept to final walkthrough, we craft bespoke residences that reflect your unique vision and lifestyle. Every home is one-of-a-kind.",
  },
  {
    icon: Hammer,
    title: "Major Renovations",
    description:
      "Transform your existing home with comprehensive renovations that honor its character while elevating every aspect of form and function.",
  },
  {
    icon: PlusSquare,
    title: "Luxury Additions",
    description:
      "Expand your living space with seamlessly integrated additions — from master suites and gourmet kitchens to outdoor living pavilions.",
  },
  {
    icon: Compass,
    title: "Design-Build Services",
    description:
      "Our integrated design-build approach streamlines your project with a single point of accountability from concept through completion.",
  },
];

const Services = () => {
  return (
    <section id="services" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 md:mb-20">
          <p className="label-uppercase text-primary mb-4">What We Do</p>
          <div className="divider-line mx-auto mb-8" />
          <h2 className="heading-section text-foreground max-w-2xl mx-auto">
            Comprehensive Luxury Building Services
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="group text-center hover-lift"
            >
              <div className="w-14 h-14 mx-auto mb-6 flex items-center justify-center border border-primary/20 group-hover:border-primary/50 transition-colors duration-300">
                <service.icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl font-medium text-foreground mb-4">
                {service.title}
              </h3>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed font-light">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
