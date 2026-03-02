import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Layers, Lightbulb, Wrench, TrendingUp } from 'lucide-react';
import { projectsConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  // Null check: if config is empty, do not render
  if (!projectsConfig.heading || projectsConfig.projects.length === 0) {
    return null;
  }

  const sectionRef = useRef<HTMLDivElement>(null);
  const projectRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Project cards animation
      projectRefs.current.forEach((project, index) => {
        if (project) {
          gsap.fromTo(
            project,
            { y: 80, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              delay: index * 0.15,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: project,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative w-full min-h-screen bg-void-black py-20 md:py-32"
    >
      {/* Section header */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p className="font-mono-custom text-xs text-neon-cyan/60 uppercase tracking-[0.3em] mb-4">
              {projectsConfig.sectionLabel}
            </p>
            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl text-white tracking-tight">
              {projectsConfig.heading}
            </h2>
          </div>
        </div>
      </div>

      {/* Projects grid */}
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {projectsConfig.projects.map((project, index) => (
            <div
              key={project.id}
              ref={(el) => { projectRefs.current[index] = el; }}
              className="group relative"
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div className="relative bg-surface/30 border border-white/10 rounded-2xl overflow-hidden hover:border-neon-cyan/30 transition-all duration-500">
                {/* Image */}
                <div className="relative h-48 md:h-56 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className={`w-full h-full object-cover transition-all duration-700 ${
                      hoveredProject === index ? 'scale-110' : 'scale-100'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-void-black via-void-black/50 to-transparent" />
                  
                  {/* Category badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-neon-cyan/20 backdrop-blur-sm text-neon-cyan text-xs font-mono-custom uppercase tracking-wider rounded-full">
                      {project.category}
                    </span>
                  </div>

                  {/* Arrow icon */}
                  <div className={`absolute top-4 right-4 w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-500 ${
                    hoveredProject === index ? 'bg-neon-cyan/20 scale-110' : ''
                  }`}>
                    <ArrowUpRight className={`w-5 h-5 transition-colors duration-300 ${
                      hoveredProject === index ? 'text-neon-cyan' : 'text-white/60'
                    }`} />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 md:p-8">
                  <h3 className="font-display text-2xl md:text-3xl text-white mb-4 group-hover:text-neon-cyan transition-colors duration-300">
                    {project.title}
                  </h3>

                  {/* Details grid */}
                  <div className="space-y-4">
                    {/* Problem */}
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Lightbulb className="w-4 h-4 text-neon-soft/60" />
                      </div>
                      <div>
                        <p className="text-xs text-white/40 uppercase tracking-wider mb-1">Problem</p>
                        <p className="text-sm text-white/60">{project.problem}</p>
                      </div>
                    </div>

                    {/* Approach */}
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Layers className="w-4 h-4 text-neon-soft/60" />
                      </div>
                      <div>
                        <p className="text-xs text-white/40 uppercase tracking-wider mb-1">Approach</p>
                        <p className="text-sm text-white/60">{project.approach}</p>
                      </div>
                    </div>

                    {/* Outcome */}
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center flex-shrink-0">
                        <TrendingUp className="w-4 h-4 text-neon-soft/60" />
                      </div>
                      <div>
                        <p className="text-xs text-white/40 uppercase tracking-wider mb-1">Outcome</p>
                        <p className="text-sm text-white/60">{project.outcome}</p>
                      </div>
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="mt-6 pt-6 border-t border-white/10">
                    <div className="flex items-center gap-2 mb-3">
                      <Wrench className="w-4 h-4 text-white/40" />
                      <span className="text-xs text-white/40 uppercase tracking-wider">Technologies</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 bg-white/5 text-white/50 text-xs font-mono-custom rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
};

export default Projects;
