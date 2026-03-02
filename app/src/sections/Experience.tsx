import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, ChevronRight } from 'lucide-react';
import { experienceConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  // Null check: if config is empty, do not render
  if (!experienceConfig.heading || experienceConfig.experiences.length === 0) {
    return null;
  }

  const sectionRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollTriggerRefs = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    if (!sectionRef.current || !timelineRef.current) return;

    const ctx = gsap.context(() => {
      // Timeline line draw animation
      if (lineRef.current) {
        const st = ScrollTrigger.create({
          trigger: timelineRef.current,
          start: 'top 70%',
          end: 'bottom 30%',
          scrub: 1,
          onUpdate: (self) => {
            if (lineRef.current) {
              gsap.set(lineRef.current, {
                transform: `scaleY(${self.progress})`,
              });
            }
          },
        });
        scrollTriggerRefs.current.push(st);
      }

      // Card animations
      cardRefs.current.forEach((card, index) => {
        if (card) {
          const direction = index % 2 === 0 ? -100 : 100;
          gsap.fromTo(
            card,
            { 
              x: direction, 
              opacity: 0,
              rotateY: direction > 0 ? 15 : -15,
            },
            {
              x: 0,
              opacity: 1,
              rotateY: 0,
              duration: 0.8,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      scrollTriggerRefs.current.forEach(st => st.kill());
      scrollTriggerRefs.current = [];
    };
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative w-full min-h-screen bg-void-black py-20 md:py-32"
    >
      {/* Section header */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p className="font-mono-custom text-xs text-neon-cyan/60 uppercase tracking-[0.3em] mb-4">
              {experienceConfig.sectionLabel}
            </p>
            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl text-white tracking-tight">
              {experienceConfig.heading}
            </h2>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div ref={timelineRef} className="relative max-w-6xl mx-auto px-6 md:px-12">
        {/* Central line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-white/10 md:-translate-x-px">
          <div
            ref={lineRef}
            className="absolute top-0 left-0 w-full bg-gradient-to-b from-neon-cyan via-neon-cyan to-transparent origin-top"
            style={{ height: '100%', transform: 'scaleY(0)' }}
          />
        </div>

        {/* Experience cards */}
        <div className="space-y-12 md:space-y-20">
          {experienceConfig.experiences.map((exp, index) => (
            <div
              key={exp.id}
              ref={(el) => { cardRefs.current[index] = el; }}
              className={`relative flex flex-col md:flex-row items-start gap-8 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Timeline node */}
              <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-neon-cyan rounded-full md:-translate-x-1.5 mt-6 z-10 shadow-[0_0_20px_rgba(0,240,255,0.5)]" />

              {/* Content card */}
              <div
                className={`ml-12 md:ml-0 md:w-[45%] ${
                  index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'
                }`}
              >
                <div className="group relative bg-surface/50 backdrop-blur-sm border border-white/10 rounded-xl p-6 md:p-8 hover:border-neon-cyan/30 transition-all duration-500">
                  {/* Glow effect on hover */}
                  <div className="absolute inset-0 bg-neon-cyan/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative">
                    {/* Header */}
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span className="px-3 py-1 bg-neon-cyan/10 text-neon-cyan text-xs font-mono-custom uppercase tracking-wider rounded-full">
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-white/50">
                        <MapPin className="w-3 h-3" />
                        {exp.location}
                      </span>
                    </div>

                    {/* Company & Role */}
                    <h3 className="font-display text-2xl md:text-3xl text-white mb-2">
                      {exp.company}
                    </h3>
                    <p className="font-mono-custom text-sm text-neon-soft/70 uppercase tracking-wider mb-4">
                      {exp.role}
                    </p>

                    {/* Description */}
                    <ul className="space-y-2 mb-6">
                      {exp.description.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-white/60">
                          <ChevronRight className="w-4 h-4 text-neon-cyan/60 mt-0.5 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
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

              {/* Spacer for alternating layout */}
              <div className="hidden md:block md:w-[45%]" />
            </div>
          ))}
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
};

export default Experience;
