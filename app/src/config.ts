// =============================================================================
// Site Configuration - Md Amir Khan Portfolio
// Edit ONLY this file to customize all content across the site.
// All animations, layouts, and styles are controlled by the components.
// =============================================================================

// -- Site-wide settings -------------------------------------------------------
export interface SiteConfig {
  title: string;
  description: string;
  language: string;
}

export const siteConfig: SiteConfig = {
  title: "Md Amir Khan | Enterprise Software Engineer",
  description: "Enterprise Software Engineer with 7+ years of experience in Android development, BLE-integrated wearable ecosystems, healthcare systems, and AI-driven solutions.",
  language: "en",
};

// -- Hero Section -------------------------------------------------------------
export interface HeroNavItem {
  label: string;
  sectionId: string;
  icon: "disc" | "play" | "calendar" | "music" | "user" | "briefcase" | "code" | "mail";
}

export interface HeroConfig {
  backgroundImage: string;
  brandName: string;
  decodeText: string;
  decodeChars: string;
  subtitle: string;
  ctaPrimary: string;
  ctaPrimaryTarget: string;
  ctaSecondary: string;
  ctaSecondaryTarget: string;
  cornerLabel: string;
  cornerDetail: string;
  navItems: HeroNavItem[];
}

export const heroConfig: HeroConfig = {
  backgroundImage: "/hero-bg.jpg",
  brandName: "MD AMIR KHAN",
  decodeText: "ENTERPRISE ENGINEER",
  decodeChars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*",
  subtitle: "Building Scalable Mobile & Intelligent Systems",
  ctaPrimary: "View Experience",
  ctaPrimaryTarget: "experience",
  ctaSecondary: "View Projects",
  ctaSecondaryTarget: "projects",
  cornerLabel: "LOCATION",
  cornerDetail: "Hyderabad, India",
  navItems: [
    { label: "About", sectionId: "about", icon: "user" },
    { label: "Experience", sectionId: "experience", icon: "briefcase" },
    { label: "Skills", sectionId: "skills", icon: "code" },
    { label: "Projects", sectionId: "projects", icon: "disc" },
    { label: "Contact", sectionId: "contact", icon: "mail" },
  ],
};

// -- About Section ------------------------------------------------------------
export interface AboutConfig {
  sectionLabel: string;
  heading: string;
  portraitImage: string;
  bio: string[];
  stats: { value: string; label: string }[];
}

export const aboutConfig: AboutConfig = {
  sectionLabel: "SYSTEM PROFILE",
  heading: "ABOUT ME",
  portraitImage: "/portrait.jpg",
  bio: [
    "I am Md Amir Khan, an Enterprise Software Engineer with 7+ years of experience architecting robust Android solutions and AI-driven systems. Currently engineering the future of healthcare at Medtronic, I specialize in building scalable mobile applications that power enterprise-grade ecosystems.",
    "My journey spans from startups to Fortune 500 companies, giving me a unique perspective on building systems that scale. At Titan Company Limited, I led the development of BLE-integrated wearable applications, handling millions of daily data syncs across smartwatch ecosystems.",
    "As an AI-certified professional, I'm actively exploring intelligent systems and agent-based workflows, bringing the power of generative AI to enterprise software. I believe in clean architecture, performance optimization, and creating seamless user experiences that make technology invisible.",
  ],
  stats: [
    { value: "7+", label: "Years Experience" },
    { value: "50+", label: "Projects Delivered" },
    { value: "4", label: "Companies" },
  ],
};

// -- Experience Section -------------------------------------------------------
export interface ExperienceItem {
  id: number;
  company: string;
  role: string;
  period: string;
  location: string;
  description: string[];
  technologies: string[];
}

export interface ExperienceConfig {
  sectionLabel: string;
  heading: string;
  experiences: ExperienceItem[];
}

export const experienceConfig: ExperienceConfig = {
  sectionLabel: "TIMELINE",
  heading: "EXPERIENCE",
  experiences: [
    {
      id: 1,
      company: "Medtronic",
      role: "Enterprise Software Engineer",
      period: "July 2025 – Present",
      location: "Hyderabad, India",
      description: [
        "Contributing to enterprise healthcare systems that impact millions of lives globally",
        "Building secure, scalable digital platforms with strong architecture practices",
        "Implementing reliable software solutions for medical device ecosystems",
        "Collaborating with cross-functional teams to deliver mission-critical applications",
      ],
      technologies: ["Android", "Kotlin", "Architecture", "Healthcare"],
    },
    {
      id: 2,
      company: "Titan Company Limited",
      role: "Android Engineer",
      period: "Nov 2021 – July 2025",
      location: "Bangalore, India",
      description: [
        "Developed smart wearable ecosystem applications serving millions of users",
        "Implemented BLE SDK integrations for seamless device-to-mobile communication",
        "Built Firebase analytics and crash monitoring systems for production reliability",
        "Optimized Datastore & Protobuf implementations for efficient data synchronization",
        "Led performance optimization efforts and managed production releases",
      ],
      technologies: ["Android", "Kotlin", "BLE", "Firebase", "Protobuf"],
    },
    {
      id: 3,
      company: "Etho Inc",
      role: "Android Developer",
      period: "May 2020 – Oct 2021",
      location: "Remote",
      description: [
        "Built scalable mobile applications with REST API integrations",
        "Implemented MVVM architecture for maintainable codebase",
        "Delivered features across the entire app lifecycle from design to deployment",
      ],
      technologies: ["Android", "Java", "Kotlin", "REST API", "MVVM"],
    },
    {
      id: 4,
      company: "Invito Software Solutions",
      role: "Android Developer",
      period: "Sept 2019 – May 2020",
      location: "Hyderabad, India",
      description: [
        "Developed Android applications for diverse client requirements",
        "Gained foundational experience in mobile app architecture",
        "Collaborated with design teams to implement pixel-perfect UI",
      ],
      technologies: ["Android", "Java", "XML", "SQLite"],
    },
    {
      id: 5,
      company: "Techaneek",
      role: "Software Engineer Trainee",
      period: "2019",
      location: "Hyderabad, India",
      description: [
        "Started professional journey in software development",
        "Learned core Android development principles and best practices",
        "Built foundational skills in programming and problem-solving",
      ],
      technologies: ["Java", "Android Basics", "OOP"],
    },
  ],
};

// -- Skills Section -----------------------------------------------------------
export interface SkillCategory {
  name: string;
  skills: string[];
}

export interface SkillsConfig {
  sectionLabel: string;
  heading: string;
  categories: SkillCategory[];
}

export const skillsConfig: SkillsConfig = {
  sectionLabel: "CORE MODULES",
  heading: "SKILLS",
  categories: [
    {
      name: "Mobile & Engineering",
      skills: [
        "Android Development",
        "Kotlin",
        "Java",
        "MVVM Architecture",
        "Clean Architecture",
        "RxJava",
        "REST APIs",
        "Firebase",
        "Performance Optimization",
        "Application Lifecycle",
      ],
    },
    {
      name: "Wearables & IoT",
      skills: [
        "BLE Integration",
        "Smart Wearable Ecosystems",
        "Device-to-Mobile Communication",
        "Data Synchronization",
        "Protobuf",
        "Datastore",
      ],
    },
    {
      name: "Enterprise Systems",
      skills: [
        "Scalable Architecture",
        "Secure Development",
        "Crash Monitoring",
        "Analytics",
        "CI/CD",
        "Version Control",
      ],
    },
    {
      name: "AI & Emerging Tech",
      skills: [
        "AI Agents",
        "Agentic Systems",
        "Generative AI",
        "Prompt Engineering",
        "AI Workflow Automation",
        "Intelligent System Design",
      ],
    },
  ],
};

// -- Projects Section ---------------------------------------------------------
export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  problem: string;
  approach: string;
  technologies: string[];
  outcome: string;
}

export interface ProjectsConfig {
  sectionLabel: string;
  heading: string;
  projects: Project[];
}

export const projectsConfig: ProjectsConfig = {
  sectionLabel: "DEPLOYED SYSTEMS",
  heading: "PROJECTS",
  projects: [
    {
      id: 1,
      title: "Enterprise Healthcare Platform",
      category: "Healthcare Systems",
      image: "/project-healthcare.jpg",
      problem: "Need for secure, scalable mobile platforms to manage medical device data and patient monitoring in real-time.",
      approach: "Architected enterprise-grade Android solutions with robust security protocols, implementing clean architecture patterns for maintainability and scalability.",
      technologies: ["Android", "Kotlin", "Security", "Architecture"],
      outcome: "Delivered reliable healthcare systems that process millions of data points daily with 99.9% uptime.",
    },
    {
      id: 2,
      title: "Smart Wearable Ecosystem",
      category: "Wearable & IoT",
      image: "/project-wearable.jpg",
      problem: "Creating seamless connectivity between smartwatches and mobile apps with real-time health data synchronization.",
      approach: "Developed comprehensive BLE integration layer with efficient data protocols, implementing Firebase for analytics and crash monitoring.",
      technologies: ["BLE", "Kotlin", "Firebase", "Protobuf"],
      outcome: "Achieved sub-second data sync across millions of devices with optimized battery consumption.",
    },
    {
      id: 3,
      title: "AI-Driven Automation System",
      category: "AI Integration",
      image: "/project-ai.jpg",
      problem: "Leveraging AI to enhance user experience and automate complex workflows in mobile applications.",
      approach: "Integrated AI agents and generative AI capabilities, implementing intelligent automation for user interactions and data processing.",
      technologies: ["Python", "AI Agents", "GenAI", "API Integration"],
      outcome: "Reduced manual task completion time by 60% through intelligent automation workflows.",
    },
    {
      id: 4,
      title: "BLE Communication Framework",
      category: "Device Integration",
      image: "/project-ble.jpg",
      problem: "Building a robust framework for low-energy Bluetooth communication across diverse hardware devices.",
      approach: "Created reusable BLE SDK with standardized APIs, implementing connection management and data packet optimization.",
      technologies: ["BLE", "Android", "Java", "Kotlin"],
      outcome: "Reduced integration time for new devices by 70% with standardized communication protocols.",
    },
  ],
};

// -- Certifications Section ---------------------------------------------------
export interface Certification {
  id: number;
  name: string;
  issuer: string;
  date: string;
  credential: string;
}

export interface CertificationsConfig {
  sectionLabel: string;
  heading: string;
  certifications: Certification[];
}

export const certificationsConfig: CertificationsConfig = {
  sectionLabel: "CREDENTIALS",
  heading: "CERTIFICATIONS",
  certifications: [
    {
      id: 1,
      name: "AI Agents and Agentic AI with Python & Generative AI",
      issuer: "Udemy",
      date: "2024",
      credential: "UC-XXXXXXXX",
    },
  ],
};

// -- Contact Section ----------------------------------------------------------
export interface ContactConfig {
  sectionLabel: string;
  heading: string;
  subheading: string;
  email: string;
  phone: string;
  linkedin: string;
  location: string;
  formCta: string;
}

export const contactConfig: ContactConfig = {
  sectionLabel: "ESTABLISH CONNECTION",
  heading: "LET'S BUILD THE FUTURE",
  subheading: "Have a project in mind? Let's create something extraordinary together.",
  email: "amirsunbeam@gmail.com",
  phone: "+91 8707576105",
  linkedin: "www.linkedin.com/in/amirkhan102",
  location: "Hyderabad, India",
  formCta: "SEND MESSAGE",
};

// -- Album Cube Section (adapted for Skills visualization) --------------------
export interface Album {
  id: number;
  title: string;
  subtitle: string;
  image: string;
}

export interface AlbumCubeConfig {
  albums: Album[];
  cubeTextures: string[];
  scrollHint: string;
}

export const albumCubeConfig: AlbumCubeConfig = {
  albums: [
    {
      id: 1,
      title: "ANDROID",
      subtitle: "MOBILE",
      image: "/cube-texture.jpg",
    },
    {
      id: 2,
      title: "AI/ML",
      subtitle: "INTELLIGENCE",
      image: "/cube-texture.jpg",
    },
    {
      id: 3,
      title: "BLE/IoT",
      subtitle: "CONNECTIVITY",
      image: "/cube-texture.jpg",
    },
    {
      id: 4,
      title: "SYSTEMS",
      subtitle: "ARCHITECTURE",
      image: "/cube-texture.jpg",
    },
  ],
  cubeTextures: [
    "/cube-texture.jpg",
    "/cube-texture.jpg",
    "/cube-texture.jpg",
    "/cube-texture.jpg",
    "/cube-texture.jpg",
    "/cube-texture.jpg",
  ],
  scrollHint: "SCROLL TO EXPLORE",
};

// -- Parallax Gallery Section (adapted for Projects) -------------------------
export interface ParallaxImage {
  id: number;
  src: string;
  alt: string;
}

export interface GalleryImage {
  id: number;
  src: string;
  title: string;
  date: string;
}

export interface ParallaxGalleryConfig {
  sectionLabel: string;
  sectionTitle: string;
  galleryLabel: string;
  galleryTitle: string;
  marqueeTexts: string[];
  endCtaText: string;
  parallaxImagesTop: ParallaxImage[];
  parallaxImagesBottom: ParallaxImage[];
  galleryImages: GalleryImage[];
}

export const parallaxGalleryConfig: ParallaxGalleryConfig = {
  sectionLabel: "EXPERTISE",
  sectionTitle: "TECHNICAL DOMAINS",
  galleryLabel: "WORK",
  galleryTitle: "PROJECT SHOWCASE",
  marqueeTexts: [
    "ANDROID DEVELOPMENT",
    "BLE INTEGRATION",
    "AI SOLUTIONS",
    "ENTERPRISE SYSTEMS",
    "WEARABLE TECH",
    "SCALABLE ARCHITECTURE",
  ],
  endCtaText: "VIEW ALL PROJECTS",
  parallaxImagesTop: [
    { id: 1, src: "/project-healthcare.jpg", alt: "Healthcare" },
    { id: 2, src: "/project-wearable.jpg", alt: "Wearable" },
    { id: 3, src: "/project-ai.jpg", alt: "AI" },
    { id: 4, src: "/project-ble.jpg", alt: "BLE" },
  ],
  parallaxImagesBottom: [
    { id: 5, src: "/project-wearable.jpg", alt: "Wearable" },
    { id: 6, src: "/project-ai.jpg", alt: "AI" },
    { id: 7, src: "/project-ble.jpg", alt: "BLE" },
    { id: 8, src: "/project-healthcare.jpg", alt: "Healthcare" },
  ],
  galleryImages: [
    { id: 1, src: "/project-healthcare.jpg", title: "Healthcare Platform", date: "2025" },
    { id: 2, src: "/project-wearable.jpg", title: "Wearable Ecosystem", date: "2024" },
    { id: 3, src: "/project-ai.jpg", title: "AI Automation", date: "2024" },
    { id: 4, src: "/project-ble.jpg", title: "BLE Framework", date: "2023" },
  ],
};

// -- Tour Schedule Section (adapted for Experience Timeline) ------------------
export interface TourDate {
  id: number;
  date: string;
  time: string;
  city: string;
  venue: string;
  status: "on-sale" | "sold-out" | "coming-soon";
  image: string;
}

export interface TourStatusLabels {
  onSale: string;
  soldOut: string;
  comingSoon: string;
  default: string;
}

export interface TourScheduleConfig {
  sectionLabel: string;
  sectionTitle: string;
  vinylImage: string;
  buyButtonText: string;
  detailsButtonText: string;
  bottomNote: string;
  bottomCtaText: string;
  statusLabels: TourStatusLabels;
  tourDates: TourDate[];
}

export const tourScheduleConfig: TourScheduleConfig = {
  sectionLabel: "CAREER PATH",
  sectionTitle: "PROFESSIONAL JOURNEY",
  vinylImage: "/cube-texture.jpg",
  buyButtonText: "VIEW DETAILS",
  detailsButtonText: "MORE INFO",
  bottomNote: "Building the future of enterprise software",
  bottomCtaText: "DOWNLOAD RESUME",
  statusLabels: {
    onSale: "CURRENT",
    soldOut: "COMPLETED",
    comingSoon: "UPCOMING",
    default: "VIEW",
  },
  tourDates: [
    {
      id: 1,
      date: "2025.07",
      time: "Present",
      city: "Hyderabad",
      venue: "Medtronic - Enterprise Software Engineer",
      status: "on-sale",
      image: "/project-healthcare.jpg",
    },
    {
      id: 2,
      date: "2021.11",
      time: "2025.07",
      city: "Bangalore",
      venue: "Titan Company - Android Engineer",
      status: "sold-out",
      image: "/project-wearable.jpg",
    },
    {
      id: 3,
      date: "2020.05",
      time: "2021.10",
      city: "Remote",
      venue: "Etho Inc - Android Developer",
      status: "sold-out",
      image: "/project-ai.jpg",
    },
    {
      id: 4,
      date: "2019.09",
      time: "2020.05",
      city: "Hyderabad",
      venue: "Invito Software - Android Developer",
      status: "sold-out",
      image: "/project-ble.jpg",
    },
  ],
};

// -- Footer Section -----------------------------------------------------------
export interface FooterImage {
  id: number;
  src: string;
}

export interface SocialLink {
  icon: "instagram" | "twitter" | "youtube" | "music" | "linkedin" | "github" | "mail";
  label: string;
  href: string;
}

export interface FooterConfig {
  portraitImage: string;
  portraitAlt: string;
  heroTitle: string;
  heroSubtitle: string;
  artistLabel: string;
  artistName: string;
  artistSubtitle: string;
  brandName: string;
  brandDescription: string;
  quickLinksTitle: string;
  quickLinks: string[];
  contactTitle: string;
  emailLabel: string;
  email: string;
  phoneLabel: string;
  phone: string;
  addressLabel: string;
  address: string;
  newsletterTitle: string;
  newsletterDescription: string;
  newsletterButtonText: string;
  subscribeAlertMessage: string;
  copyrightText: string;
  bottomLinks: string[];
  socialLinks: SocialLink[];
  galleryImages: FooterImage[];
}

export const footerConfig: FooterConfig = {
  portraitImage: "/portrait.jpg",
  portraitAlt: "Md Amir Khan",
  heroTitle: "LET'S CONNECT",
  heroSubtitle: "Ready to build something extraordinary?",
  artistLabel: "ENGINEER",
  artistName: "MD AMIR KHAN",
  artistSubtitle: "Enterprise Software Engineer",
  brandName: "MD AMIR KHAN",
  brandDescription: "Building scalable mobile & intelligent systems. 7+ years of experience in Android development, BLE-integrated wearable ecosystems, and AI-driven solutions.",
  quickLinksTitle: "QUICK LINKS",
  quickLinks: ["About", "Experience", "Skills", "Projects", "Contact"],
  contactTitle: "CONTACT",
  emailLabel: "Email",
  email: "amirsunbeam@gmail.com",
  phoneLabel: "Phone",
  phone: "+91 8707576105",
  addressLabel: "Location",
  address: "Hyderabad, India",
  newsletterTitle: "STAY UPDATED",
  newsletterDescription: "Subscribe to receive updates on new projects and technologies.",
  newsletterButtonText: "SUBSCRIBE",
  subscribeAlertMessage: "Thank you for subscribing!",
  copyrightText: "© 2025 Md Amir Khan. All rights reserved.",
  bottomLinks: ["Privacy Policy", "Terms of Service"],
  socialLinks: [
    { icon: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/amirkhan102" },
    { icon: "github", label: "GitHub", href: "#" },
    { icon: "mail", label: "Email", href: "mailto:amirsunbeam@gmail.com" },
  ],
  galleryImages: [
    { id: 1, src: "/project-healthcare.jpg" },
    { id: 2, src: "/project-wearable.jpg" },
    { id: 3, src: "/project-ai.jpg" },
    { id: 4, src: "/project-ble.jpg" },
  ],
};
