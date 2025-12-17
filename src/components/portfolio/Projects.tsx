const projects = [
  {
    title: 'Homeowners Subdivision Website',
    description: 'A community website for homeowners subdivisions with property listings, resident portal, and admin management.',
    tech: ['C#', '.NET', 'React', 'Tailwind CSS', 'MySQL'],
    image: 'https://images.unsplash.com/photo-1505691723518-36a3ed3a7f1f?w=1200&h=800&fit=crop'
  },
  {
    title: 'CCS-Monitoring System',
    description: 'A CCS monitoring system for environmental sensors with data visualization, logging, and alerting.',
    tech: ['Python', 'React', 'Tailwind CSS', 'SQLite'],
    image: 'https://images.unsplash.com/photo-1581091215367-6b3b2d99d4a4?w=1200&h=800&fit=crop'
  },
  {
    title: 'Portfolio with AI Chatbot',
    description: 'A personal portfolio integrated with an AI chatbot using Flowise for conversational demos and project walkthroughs.',
    tech: ['React', 'Tailwind CSS', 'Flowise'],
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&h=800&fit=crop'
  }
];

const Projects = () => {
  return (
    <section id="projects" className="section-padding bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-2">Portfolio</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Featured <span className="text-gradient">Projects</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Here are some of the projects I've worked on that showcase my skills and experience
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <div 
                key={project.title}
                className="group rounded-2xl bg-card border border-border overflow-hidden hover-lift"
              >
                <div className="aspect-video bg-white" />
                <div className="p-6">
                  <h3 className="font-semibold text-xl mb-2">{project.title}</h3>
                  <p className="text-muted-foreground mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
                      <span 
                        key={tech}
                        className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
