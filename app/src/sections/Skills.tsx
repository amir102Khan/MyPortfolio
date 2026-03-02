import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { skillsConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

const Skills = () => {
  // Null check: if config is empty, do not render
  if (!skillsConfig.heading || skillsConfig.categories.length === 0) {
    return null;
  }

  const sectionRef = useRef<HTMLDivElement>(null);
  const categoryRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Category cards animation
      categoryRefs.current.forEach((category, index) => {
        if (category) {
          gsap.fromTo(
            category,
            { y: 60, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              delay: index * 0.1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: category,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              },
            }
          );

          // Skill tags stagger animation
          const tags = category.querySelectorAll('.skill-tag');
          gsap.fromTo(
            tags,
            { scale: 0.8, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.4,
              stagger: 0.05,
              ease: 'back.out(1.7)',
              scrollTrigger: {
                trigger: category,
                start: 'top 80%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const getCategoryColor = (index: number) => {
    const colors = [
      'from-neon-cyan/20 to-neon-cyan/5',
      'from-neon-blue/20 to-neon-blue/5',
      'from-violet-500/20 to-violet-500/5',
      'from-emerald-500/20 to-emerald-500/5',
    ];
    return colors[index % colors.length];
  };

  const getCategoryBorder = (index: number) => {
    const colors = [
      'border-neon-cyan/20 hover:border-neon-cyan/40',
      'border-neon-blue/20 hover:border-neon-blue/40',
      'border-violet-500/20 hover:border-violet-500/40',
      'border-emerald-500/20 hover:border-emerald-500/40',
    ];
    return colors[index % colors.length];
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative w-full min-h-screen bg-void-black py-20 md:py-32"
    >
      {/* Section header */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16">
        <div className="text-center">
          <p className="font-mono-custom text-xs text-neon-cyan/60 uppercase tracking-[0.3em] mb-4">
            {skillsConfig.sectionLabel}
          </p>
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl text-white tracking-tight">
            {skillsConfig.heading}
          </h2>
        </div>
      </div>

      {/* Skills grid */}
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {skillsConfig.categories.map((category, index) => (
            <div
              key={category.name}
              ref={(el) => { categoryRefs.current[index] = el; }}
              className={`group relative bg-gradient-to-br ${getCategoryColor(index)} border ${getCategoryBorder(index)} rounded-2xl p-6 md:p-8 transition-all duration-500`}
            >
              {/* Category title */}
              <h3 className="font-display text-xl md:text-2xl text-white mb-6 flex items-center gap-3">
                <span className="w-2 h-2 bg-neon-cyan rounded-full" />
                {category.name}
              </h3>

              {/* Skills tags */}
              <div className="flex flex-wrap gap-2 md:gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="skill-tag px-3 py-2 bg-white/5 border border-white/10 text-white/80 text-sm font-mono-custom rounded-lg hover:bg-white/10 hover:border-white/20 hover:text-white transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Decorative corner */}
              <div className="absolute top-4 right-4 w-8 h-8 border-t border-r border-white/10 rounded-tr-lg opacity-50 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
};

export default Skills;
