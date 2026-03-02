import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { aboutConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  // Null check: if config is empty, do not render
  if (!aboutConfig.heading && !aboutConfig.portraitImage) {
    return null;
  }

  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRefs = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Image reveal animation
      if (imageRef.current) {
        const st = ScrollTrigger.create({
          trigger: imageRef.current,
          start: 'top 80%',
          end: 'top 30%',
          scrub: 1,
          onUpdate: (self) => {
            if (imageRef.current) {
              const progress = self.progress;
              gsap.set(imageRef.current.querySelector('img'), {
                filter: `grayscale(${100 - progress * 100}%) blur(${10 - progress * 10}px)`,
                clipPath: `polygon(0 0, ${progress * 100}% 0, ${progress * 100}% 100%, 0 100%)`,
              });
            }
          },
        });
        scrollTriggerRefs.current.push(st);
      }

      // Content fade in
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current.querySelectorAll('.bio-text'),
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 70%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Stats counter animation
      if (statsRef.current) {
        const statItems = statsRef.current.querySelectorAll('.stat-item');
        gsap.fromTo(
          statItems,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => {
      ctx.revert();
      scrollTriggerRefs.current.forEach(st => st.kill());
      scrollTriggerRefs.current = [];
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full min-h-screen bg-void-black py-20 md:py-32"
    >
      {/* Section label */}
      <div className="absolute top-20 left-8 md:left-12">
        <p className="font-mono-custom text-xs text-neon-cyan/60 uppercase tracking-[0.3em]">
          {aboutConfig.sectionLabel}
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Image Column */}
          <div ref={imageRef} className="relative lg:sticky lg:top-32">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
              <img
                src={aboutConfig.portraitImage}
                alt="Md Amir Khan"
                className="w-full h-full object-cover"
                style={{
                  filter: 'grayscale(100%) blur(10px)',
                  clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)',
                }}
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-void-black/60 via-transparent to-transparent" />
              
              {/* Decorative border */}
              <div className="absolute inset-0 border border-white/10 rounded-2xl" />
            </div>

            {/* Floating accent */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border border-neon-cyan/30 rounded-full" />
            <div className="absolute -top-6 -left-6 w-20 h-20 bg-neon-cyan/10 rounded-full blur-xl" />
          </div>

          {/* Content Column */}
          <div ref={contentRef} className="pt-8 lg:pt-16">
            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl text-white mb-8 tracking-tight">
              {aboutConfig.heading}
            </h2>

            <div className="space-y-6 mb-12">
              {aboutConfig.bio.map((paragraph, index) => (
                <p
                  key={index}
                  className="bio-text text-base md:text-lg text-white/70 leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Stats */}
            <div
              ref={statsRef}
              className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10"
            >
              {aboutConfig.stats.map((stat, index) => (
                <div key={index} className="stat-item">
                  <p className="font-display text-4xl md:text-5xl text-neon-cyan mb-2">
                    {stat.value}
                  </p>
                  <p className="font-mono-custom text-xs text-white/50 uppercase tracking-wider">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
};

export default About;
