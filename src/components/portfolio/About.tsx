import { Code2, Lightbulb, Rocket, Users } from 'lucide-react';

const highlights = [
  {
    icon: Code2,
    title: 'Clean Code',
    description: 'Writing maintainable, scalable, and well-documented code'
  },
  {
    icon: Lightbulb,
    title: 'Problem Solver',
    description: 'Turning complex challenges into elegant solutions'
  },
  {
    icon: Rocket,
    title: 'Fast Learner',
    description: 'Constantly adapting to new technologies and frameworks'
  },
  {
    icon: Users,
    title: 'Team Player',
    description: 'Collaborating effectively in agile environments'
  }
];

const About = () => {
  return (
    <section id="about" className="section-padding bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-2">About Me</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Passionate Developer & <span className="text-gradient">Lifelong Learner</span>
            </h2>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm Christopher Aron Abao, a 4th-year Bachelor of Science in Information Technology 
                student with a deep passion for full-stack web development. My journey in tech 
                started with curiosity and has evolved into a commitment to creating impactful 
                digital experiences.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I specialize in building responsive, user-friendly applications using modern 
                technologies like React, Node.js, and various databases. I believe in writing 
                clean, efficient code and continuously improving my craft.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                When I'm not coding, I enjoy exploring new technologies, contributing to 
                open-source projects, and sharing knowledge with fellow developers.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <div 
                  key={item.title}
                  className="p-6 rounded-2xl bg-card border border-border hover-lift group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
