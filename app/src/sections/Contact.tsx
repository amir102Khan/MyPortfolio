import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MapPin, Linkedin, Send, ArrowRight } from 'lucide-react';
import { contactConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  // Null check: if config is empty, do not render
  if (!contactConfig.heading) {
    return null;
  }

  const sectionRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Info section animation
      if (infoRef.current) {
        gsap.fromTo(
          infoRef.current.querySelectorAll('.info-item'),
          { x: -40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: infoRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Form animation
      if (formRef.current) {
        gsap.fromTo(
          formRef.current.querySelectorAll('.form-field'),
          { x: 40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: formRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      
      // Reset submitted state after 3 seconds
      setTimeout(() => setSubmitted(false), 3000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full min-h-screen bg-void-black py-20 md:py-32"
    >
      {/* Section header */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16">
        <div className="text-center">
          <p className="font-mono-custom text-xs text-neon-cyan/60 uppercase tracking-[0.3em] mb-4">
            {contactConfig.sectionLabel}
          </p>
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl text-white tracking-tight mb-4">
            {contactConfig.heading}
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            {contactConfig.subheading}
          </p>
        </div>
      </div>

      {/* Contact content */}
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact Info */}
          <div ref={infoRef} className="space-y-8">
            {/* Email */}
            <div className="info-item group">
              <a
                href={`mailto:${contactConfig.email}`}
                className="flex items-start gap-4 p-6 bg-surface/30 border border-white/10 rounded-xl hover:border-neon-cyan/30 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-neon-cyan/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-neon-cyan/20 transition-colors">
                  <Mail className="w-5 h-5 text-neon-cyan" />
                </div>
                <div>
                  <p className="text-xs text-white/40 uppercase tracking-wider mb-1">Email</p>
                  <p className="text-lg text-white group-hover:text-neon-cyan transition-colors">
                    {contactConfig.email}
                  </p>
                </div>
                <ArrowRight className="w-5 h-5 text-white/30 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>

            {/* Phone */}
            <div className="info-item group">
              <a
                href={`tel:${contactConfig.phone.replace(/\s/g, '')}`}
                className="flex items-start gap-4 p-6 bg-surface/30 border border-white/10 rounded-xl hover:border-neon-cyan/30 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-neon-cyan/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-neon-cyan/20 transition-colors">
                  <Phone className="w-5 h-5 text-neon-cyan" />
                </div>
                <div>
                  <p className="text-xs text-white/40 uppercase tracking-wider mb-1">Phone</p>
                  <p className="text-lg text-white group-hover:text-neon-cyan transition-colors">
                    {contactConfig.phone}
                  </p>
                </div>
                <ArrowRight className="w-5 h-5 text-white/30 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>

            {/* LinkedIn */}
            <div className="info-item group">
              <a
                href={`https://${contactConfig.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 p-6 bg-surface/30 border border-white/10 rounded-xl hover:border-neon-cyan/30 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-neon-cyan/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-neon-cyan/20 transition-colors">
                  <Linkedin className="w-5 h-5 text-neon-cyan" />
                </div>
                <div>
                  <p className="text-xs text-white/40 uppercase tracking-wider mb-1">LinkedIn</p>
                  <p className="text-lg text-white group-hover:text-neon-cyan transition-colors">
                    {contactConfig.linkedin}
                  </p>
                </div>
                <ArrowRight className="w-5 h-5 text-white/30 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>

            {/* Location */}
            <div className="info-item flex items-start gap-4 p-6 bg-surface/30 border border-white/10 rounded-xl">
              <div className="w-12 h-12 bg-neon-cyan/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-neon-cyan" />
              </div>
              <div>
                <p className="text-xs text-white/40 uppercase tracking-wider mb-1">Location</p>
                <p className="text-lg text-white">{contactConfig.location}</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="relative">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              {/* Name field */}
              <div className="form-field">
                <label className="block text-xs text-white/40 uppercase tracking-wider mb-2">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-4 bg-surface/30 border border-white/10 rounded-xl text-white placeholder:text-white/30 focus:outline-none focus:border-neon-cyan/50 transition-colors"
                  placeholder="Your name"
                />
              </div>

              {/* Email field */}
              <div className="form-field">
                <label className="block text-xs text-white/40 uppercase tracking-wider mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-4 bg-surface/30 border border-white/10 rounded-xl text-white placeholder:text-white/30 focus:outline-none focus:border-neon-cyan/50 transition-colors"
                  placeholder="your@email.com"
                />
              </div>

              {/* Message field */}
              <div className="form-field">
                <label className="block text-xs text-white/40 uppercase tracking-wider mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-4 bg-surface/30 border border-white/10 rounded-xl text-white placeholder:text-white/30 focus:outline-none focus:border-neon-cyan/50 transition-colors resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              {/* Submit button */}
              <div className="form-field">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-4 rounded-xl font-display text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300 ${
                    submitted
                      ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                      : 'bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/30 hover:bg-neon-cyan/30'
                  }`}
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-neon-cyan/30 border-t-neon-cyan rounded-full animate-spin" />
                      Sending...
                    </span>
                  ) : submitted ? (
                    <span>Message Sent!</span>
                  ) : (
                    <>
                      {contactConfig.formCta}
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Decorative element */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-neon-cyan/5 rounded-full blur-3xl" />
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
};

export default Contact;
