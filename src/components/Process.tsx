const steps = [
  {
    number: "01",
    title: "Discovery & Vision",
    description:
      "We begin with an in-depth consultation to understand your lifestyle, preferences, and aspirations for your home.",
  },
  {
    number: "02",
    title: "Design & Planning",
    description:
      "Our design team creates detailed architectural plans and 3D renderings, refining every detail until the vision is perfect.",
  },
  {
    number: "03",
    title: "Precision Build",
    description:
      "Our master craftsmen bring the design to life with meticulous attention to detail, premium materials, and transparent communication.",
  },
  {
    number: "04",
    title: "Reveal & Beyond",
    description:
      "We conduct a thorough walkthrough and remain your dedicated partner for any needs long after the project is complete.",
  },
];

const Process = () => {
  return (
    <section id="process" className="section-padding bg-charcoal">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 md:mb-20">
          <p className="label-uppercase text-parchment/60 mb-4">Our Process</p>
          <div className="w-16 h-px bg-parchment/30 mx-auto mb-8" />
          <h2 className="heading-section text-parchment max-w-2xl mx-auto">
            A Refined Approach to Building
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              <span className="font-serif text-6xl font-bold text-parchment/10 mb-4 block">
                {step.number}
              </span>
              <h3 className="font-serif text-xl font-medium text-parchment mb-3">
                {step.title}
              </h3>
              <p className="font-sans text-sm text-parchment/60 leading-relaxed font-light">
                {step.description}
              </p>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 right-0 translate-x-1/2 w-12 h-px bg-parchment/20" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
