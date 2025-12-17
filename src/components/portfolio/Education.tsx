import { GraduationCap, Award, Calendar } from 'lucide-react';

const education = [
  {
    degree: 'Bachelor of Science in Information Technology',
    school: 'University of Cebu - Main Campus',
    year: '2021 - Present (4th Year)',
    description: 'Specializing in Software Development with focus on web technologies and database management.',
    highlights: ['Dean\'s List', 'Web Development Club President', 'Capstone Project Lead']
  }
];

// Certifications removed per request

const Education = () => {
  return (
    <section id="education" className="section-padding">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-2">Background</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Education & <span className="text-gradient">Certifications</span>
            </h2>
          </div>
          
          <div className="grid lg:grid-cols-1 gap-12">
            {/* Education */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold">Education</h3>
              </div>
              
              {education.map((edu) => (
                <div 
                  key={edu.degree}
                  className="p-6 rounded-2xl bg-card border border-border hover-lift"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="font-semibold text-lg">{edu.degree}</h4>
                      <p className="text-muted-foreground">{edu.school}</p>
                    </div>
                    <span className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      {edu.year}
                    </span>
                  </div>
                  <p className="text-muted-foreground mb-4">{edu.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {edu.highlights.map((highlight) => (
                      <span 
                        key={highlight}
                        className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            
            {/* Certifications removed */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
