import projectKitchen from "@/assets/project-kitchen.jpg";
import projectLiving from "@/assets/project-living.jpg";
import projectExterior from "@/assets/project-exterior.jpg";
import projectBathroom from "@/assets/project-bathroom.jpg";

const projects = [
  {
    image: projectExterior,
    title: "The Ashford Estate",
    category: "Custom Home",
    description: "A 6,200 sq ft stone and cedar masterpiece nestled on five wooded acres.",
  },
  {
    image: projectLiving,
    title: "Timber Ridge Lodge",
    category: "Custom Home",
    description: "Mountain lodge living with soaring timber ceilings and panoramic views.",
  },
  {
    image: projectKitchen,
    title: "Whitmore Kitchen",
    category: "Major Renovation",
    description: "A complete culinary transformation featuring white oak and honed marble.",
  },
  {
    image: projectBathroom,
    title: "Stonegate Spa Suite",
    category: "Luxury Addition",
    description: "A private spa retreat with natural stone, timber, and skylights.",
  },
];

const FeaturedProjects = () => {
  return (
    <section id="portfolio" className="section-padding bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 md:mb-20">
          <p className="label-uppercase text-primary mb-4">Featured Projects</p>
          <div className="divider-line mx-auto mb-8" />
          <h2 className="heading-section text-foreground max-w-2xl mx-auto">
            A Portfolio of Distinction
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group cursor-pointer"
            >
              <div className="overflow-hidden mb-6">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-[400px] md:h-[500px] object-cover image-reveal group-hover:scale-105"
                  loading="lazy"
                  width={800}
                  height={1000}
                />
              </div>
              <p className="label-uppercase text-primary text-xs mb-2">
                {project.category}
              </p>
              <h3 className="font-serif text-2xl font-medium text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                {project.title}
              </h3>
              <p className="text-body text-muted-foreground text-sm">
                {project.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
