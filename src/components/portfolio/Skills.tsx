const skillCategories = [
  {
    title: 'Frontend',
    skills: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Next.js', 'Redux']
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express.js', 'Python', 'PHP', 'REST APIs', 'GraphQL']
  },
  {
    title: 'Database',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Firebase', 'Supabase']
  },
  {
    title: 'Tools & Others',
    skills: ['Git', 'Docker', 'VS Code', 'Figma', 'Postman', 'Linux', 'AWS', 'Vercel']
  }
];

const Skills = () => {
  return (
    <section id="skills" className="section-padding">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-2">Skills & Technologies</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              My <span className="text-gradient">Tech Stack</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              I work with a variety of modern technologies to build robust and scalable applications
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <div 
                key={category.title}
                className="p-6 rounded-2xl bg-card border border-border hover-lift"
              >
                <h3 className="font-semibold text-lg mb-4 text-primary">{category.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span 
                      key={skill}
                      className="px-3 py-1.5 text-sm rounded-full bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
