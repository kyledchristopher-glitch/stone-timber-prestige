import { Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "Stone & Timber didn't just build our home — they brought our dream to life. The attention to detail and level of craftsmanship is simply unmatched.",
    author: "James & Catherine Whitfield",
    project: "The Ashford Estate",
  },
  {
    quote:
      "From the first consultation to move-in day, every interaction was professional, transparent, and genuinely caring. They exceeded every expectation.",
    author: "Dr. Michael Harrington",
    project: "Timber Ridge Lodge",
  },
  {
    quote:
      "Our kitchen renovation transformed not just a room, but how our family lives. Stone & Timber's team is truly exceptional at what they do.",
    author: "The Reynolds Family",
    project: "Whitmore Kitchen Renovation",
  },
];

const Testimonials = () => {
  return (
    <section className="section-padding bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 md:mb-20">
          <p className="label-uppercase text-primary mb-4">Client Testimonials</p>
          <div className="divider-line mx-auto mb-8" />
          <h2 className="heading-section text-foreground max-w-2xl mx-auto">
            Words From Those We've Built For
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.author}
              className="p-8 md:p-10 border border-border hover:border-primary/30 transition-colors duration-500"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-warm-gold text-warm-gold"
                  />
                ))}
              </div>
              <blockquote className="font-serif text-lg text-foreground italic leading-relaxed mb-8">
                "{testimonial.quote}"
              </blockquote>
              <div>
                <p className="font-sans text-sm font-semibold text-foreground">
                  {testimonial.author}
                </p>
                <p className="font-sans text-xs text-muted-foreground mt-1">
                  {testimonial.project}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
