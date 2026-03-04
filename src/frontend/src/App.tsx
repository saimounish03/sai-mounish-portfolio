import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Award,
  Briefcase,
  ChevronDown,
  Code2,
  Database,
  Download,
  ExternalLink,
  FolderKanban,
  Github,
  Globe,
  GraduationCap,
  Heart,
  Linkedin,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  Send,
  Terminal,
  Trophy,
  Wrench,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { SiCodechef, SiGoogle, SiHackerrank, SiLeetcode } from "react-icons/si";

// ─── Particle Background ──────────────────────────────────────────────────────

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  isBlue: boolean;
}

function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);

  const initParticles = useCallback((w: number, h: number) => {
    const count = 90;
    particlesRef.current = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.55,
      vy: (Math.random() - 0.5) * 0.55,
      r: Math.random() * 2.2 + 1,
      isBlue: Math.random() > 0.42,
    }));
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const setSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles(canvas.width, canvas.height);
    };
    setSize();
    window.addEventListener("resize", setSize);

    const CONNECTION_DIST = 120;

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const pts = particlesRef.current;

      // Draw connections
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONNECTION_DIST) {
            const alpha = (1 - dist / CONNECTION_DIST) * 0.18;
            const blueish = pts[i].isBlue || pts[j].isBlue;
            ctx.strokeStyle = blueish
              ? `rgba(100, 180, 255, ${alpha})`
              : `rgba(180, 180, 200, ${alpha * 0.8})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw particles & move
      for (const p of pts) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.isBlue
          ? "rgba(100, 180, 255, 0.45)"
          : "rgba(180, 180, 200, 0.3)";
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      }

      animFrameRef.current = requestAnimationFrame(draw);
    };

    animFrameRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener("resize", setSize);
    };
  }, [initParticles]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: -1,
        pointerEvents: "none",
      }}
    />
  );
}

// ─── Typewriter Hook ──────────────────────────────────────────────────────────

const TYPEWRITER_PHRASES = ["Yerramsetty Sai Mounish", "Software Developer"];
const TYPE_SPEED = 65;
const DELETE_SPEED = 38;
const PAUSE_AFTER_TYPE = 2200;
const PAUSE_AFTER_DELETE = 500;

function useTypewriter() {
  const [displayed, setDisplayed] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showCursor, setShowCursor] = useState(true);

  // Blinking cursor
  useEffect(() => {
    const id = setInterval(() => setShowCursor((v) => !v), 530);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const phrase = TYPEWRITER_PHRASES[phraseIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting) {
      if (displayed.length < phrase.length) {
        timeout = setTimeout(() => {
          setDisplayed(phrase.slice(0, displayed.length + 1));
        }, TYPE_SPEED);
      } else {
        timeout = setTimeout(() => setIsDeleting(true), PAUSE_AFTER_TYPE);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => {
          setDisplayed(phrase.slice(0, displayed.length - 1));
        }, DELETE_SPEED);
      } else {
        timeout = setTimeout(() => {
          setIsDeleting(false);
          setPhraseIndex((i) => (i + 1) % TYPEWRITER_PHRASES.length);
        }, PAUSE_AFTER_DELETE);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, phraseIndex]);

  return { displayed, showCursor, isNamePhrase: phraseIndex === 0 };
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Profiles", href: "#coding-profiles" },
  { label: "Contact", href: "#contact" },
];

const SKILL_GROUPS = [
  {
    label: "Programming Languages",
    icon: Terminal,
    skills: ["C", "Python", "JavaScript"],
    color: "gold",
  },
  {
    label: "Web Development",
    icon: Globe,
    skills: ["HTML", "CSS", "JavaScript", "React.js", "Node.js", "Django"],
    color: "teal",
  },
  {
    label: "Databases",
    icon: Database,
    skills: ["MongoDB", "MySQL"],
    color: "accent",
  },
  {
    label: "Tools",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code", "Postman"],
    color: "muted",
  },
];

const PROJECTS = [
  {
    title: "Property Sales & Rental Management Platform",
    description:
      "A full-stack property management platform with real-time data visualization, CRUD operations, and category-based filtering.",
    bullets: [
      "Developed a full-stack property management platform using the MERN stack",
      "Implemented CRUD operations and category-based filtering",
      "Integrated real-time data visualization with interactive charts",
    ],
    tech: ["MongoDB", "Express.js", "React.js", "Node.js"],
    icon: "🏠",
  },
  {
    title: "Loan Management & EMI Calculator System",
    description:
      "A Python-based system for complete loan lifecycle management with MySQL backend and intuitive admin/customer interfaces.",
    bullets: [
      "Implemented modules for customer registration, loan application, EMI calculation, and payment management",
      "Designed a user-friendly interface for admin and customers",
      "Integrated MySQL database for secure data storage and retrieval",
    ],
    tech: ["Python", "Django", "MySQL"],
    icon: "🏦",
  },
];

const CERTIFICATIONS = [
  {
    name: "Salesforce AI Associate",
    issuer: "Salesforce",
    icon: "☁️",
    href: "https://www.salesforce.com/trailblazer/efqodkfryjxvayuaih",
  },
  {
    name: "MongoDB Associate Developer",
    issuer: "MongoDB",
    icon: "🍃",
    href: "https://www.credly.com/badges/ca583a20-2b58-446d-ab50-9ca6da91ccdb",
  },
];

const CODING_PROFILES = [
  {
    name: "CodeChef",
    href: "https://www.codechef.com/users/kl_2300033138",
    icon: SiCodechef,
    description: "Competitive Programming",
    color: "#5B4638",
  },
  {
    name: "HackerRank",
    href: "https://www.hackerrank.com/profile/h2300033138",
    icon: SiHackerrank,
    description: "Problem Solving & Skill Verification",
    color: "#00EA64",
  },
  {
    name: "LeetCode",
    href: "https://leetcode.com/u/klu2300033138/",
    icon: SiLeetcode,
    description: "DSA Practice & Interviews",
    color: "#FFA116",
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function useScrollSpy(ids: string[]) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const handler = () => {
      const scrollPos = window.scrollY + 120;
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActive(ids[i]);
          return;
        }
      }
      setActive("");
    };
    window.addEventListener("scroll", handler, { passive: true });
    handler();
    return () => window.removeEventListener("scroll", handler);
  }, [ids]);
  return active;
}

// ─── Section wrapper ──────────────────────────────────────────────────────────

function Section({
  id,
  children,
  className = "",
  "data-ocid": dataOcid,
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
  "data-ocid"?: string;
}) {
  return (
    <section id={id} data-ocid={dataOcid} className={`py-20 px-4 ${className}`}>
      <div className="max-w-5xl mx-auto">{children}</div>
    </section>
  );
}

function SectionHeading({
  icon: Icon,
  label,
}: {
  icon: React.ElementType;
  label: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="flex items-center gap-3 mb-12"
    >
      <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
        <Icon className="w-5 h-5 text-primary" />
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-foreground">
        {label}
      </h2>
      <div className="flex-1 h-px bg-gradient-to-r from-border to-transparent ml-2" />
    </motion.div>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const sectionIds = NAV_LINKS.map((l) =>
    l.href.replace("#", "").replace("coding-profiles", "coding-profiles"),
  );
  const active = useScrollSpy(sectionIds);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const ocidMap: Record<string, string> = {
    about: "nav.about.link",
    education: "nav.education.link",
    skills: "nav.skills.link",
    experience: "nav.experience.link",
    projects: "nav.projects.link",
    certifications: "nav.certifications.link",
    "coding-profiles": "nav.coding_profiles.link",
    contact: "nav.contact.link",
  };

  return (
    <>
      <motion.header
        initial={{ y: -64, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-background/90 backdrop-blur-md border-b border-border shadow-card"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            className="font-display text-lg font-bold text-gradient-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
          >
            YSM
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = active === id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  data-ocid={ocidMap[id]}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    isActive
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </motion.header>

      {/* Mobile nav drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 left-0 right-0 z-40 bg-background/95 backdrop-blur-md border-b border-border shadow-card"
          >
            <nav className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const id = link.href.replace("#", "");
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    data-ocid={ocidMap[id]}
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-2.5 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  const { displayed, showCursor, isNamePhrase } = useTypewriter();

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Decorative glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-[rgba(100,180,255,0.05)] blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-56 h-56 rounded-full bg-[rgba(180,180,200,0.04)] blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[rgba(100,180,255,0.03)] blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        {/* Let's Connect greeting */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="mb-2"
        >
          <span className="font-cabinet text-sm sm:text-base font-semibold tracking-[0.25em] uppercase text-[rgba(100,180,255,0.85)]">
            Let&apos;s Connect
          </span>
        </motion.div>

        {/* Typewriter hero block */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mb-6"
        >
          {/* Static prefix */}
          <p className="font-cabinet text-xl sm:text-2xl font-medium text-white/70 mb-2 tracking-wide">
            Hi, I&apos;m
          </p>

          {/* Animated name / role */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05] min-h-[1.15em] flex items-center justify-center">
            <span
              className={
                isNamePhrase
                  ? "text-white drop-shadow-[0_0_30px_rgba(100,180,255,0.4)]"
                  : "text-[rgba(100,180,255,1)] drop-shadow-[0_0_30px_rgba(100,180,255,0.6)]"
              }
            >
              {displayed}
            </span>
            <span
              className="ml-0.5 inline-block w-[3px] h-[0.85em] rounded-sm align-middle"
              style={{
                background: isNamePhrase
                  ? "rgba(255,255,255,0.9)"
                  : "rgba(100,180,255,1)",
                opacity: showCursor ? 1 : 0,
                transition: "opacity 0.1s",
                verticalAlign: "middle",
                marginTop: "2px",
              }}
            />
          </h1>
        </motion.div>

        {/* Sub-description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-muted-foreground text-base sm:text-lg mb-8 max-w-xl mx-auto leading-relaxed"
        >
          Third-year B.Tech student at KL University — building with the MERN
          stack, passionate about Web Development &amp; DSA.
        </motion.p>

        {/* Contact links */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-4 mb-10 text-sm"
        >
          <a
            href="mailto:2300033138cseelge@gmail.com"
            data-ocid="hero.email.link"
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
          >
            <Mail className="w-4 h-4 group-hover:scale-110 transition-transform" />
            <span>2300033138cseelge@gmail.com</span>
          </a>
          <a
            href="tel:7993564378"
            data-ocid="hero.phone.link"
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
          >
            <Phone className="w-4 h-4 group-hover:scale-110 transition-transform" />
            <span>+91 7993564378</span>
          </a>
          <a
            href="https://github.com/saimounish03"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="hero.github.link"
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
          >
            <Github className="w-4 h-4 group-hover:scale-110 transition-transform" />
            <span>GitHub</span>
          </a>
          <a
            href="https://www.linkedin.com/in/yerramsetty-sai-mounish-1841b732b/"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="hero.linkedin.link"
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
          >
            <Linkedin className="w-4 h-4 group-hover:scale-110 transition-transform" />
            <span>LinkedIn</span>
          </a>
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <Button
            size="lg"
            data-ocid="hero.primary_button"
            className="bg-primary text-primary-foreground hover:bg-primary/90 font-cabinet font-semibold px-8 shadow-glow hover:shadow-glow transition-all duration-300"
            onClick={() =>
              document
                .getElementById("projects")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            View Projects
            <ChevronDown className="ml-2 w-4 h-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            data-ocid="hero.secondary_button"
            className="border-border text-foreground hover:bg-secondary font-cabinet font-semibold px-8 transition-all duration-300"
            asChild
          >
            <a
              href="/assets/uploads/Sai_Mounish_Resume.pdf"
              download
              aria-label="Download Resume"
            >
              <Download className="mr-2 w-4 h-4" />
              Download Resume
            </a>
          </Button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground animate-bounce"
      >
        <ChevronDown className="w-6 h-6" />
      </motion.div>
    </section>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────

function About() {
  return (
    <Section id="about" data-ocid="about.section" className="section-divider">
      <SectionHeading icon={Code2} label="About Me" />
      <div className="grid md:grid-cols-5 gap-12 items-center">
        {/* Avatar placeholder */}
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="md:col-span-2 flex justify-center"
        >
          <div className="relative">
            <div className="w-48 h-48 md:w-56 md:h-56 rounded-2xl border border-border shadow-card overflow-hidden">
              <img
                src="/assets/uploads/profile-1.jpg"
                alt="Yerramsetty Sai Mounish"
                className="w-full h-full object-cover object-top"
              />
            </div>
            {/* Decorative ring */}
            <div className="absolute -inset-3 rounded-2xl border border-primary/15 pointer-events-none" />
            <div className="absolute -inset-6 rounded-3xl border border-primary/8 pointer-events-none" />
          </div>
        </motion.div>

        {/* Bio */}
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="md:col-span-3 space-y-6"
        >
          <p className="text-muted-foreground text-lg leading-relaxed">
            Enthusiastic and motivated Computer Science and Engineering student.
            I constantly seek to engage my knowledge to learn something useful
            and keep challenging myself to be a better performer.
          </p>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Seeking an internship opportunity to leverage my skills in{" "}
            <span className="text-primary font-semibold">Web Development</span>,{" "}
            <span className="text-accent font-semibold">Data Structures</span>,
            and{" "}
            <span className="text-primary font-semibold">Algorithms (DSA)</span>{" "}
            while contributing to innovative and impactful projects.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            {["MERN Stack", "DSA", "Python", "Full Stack Dev"].map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="text-xs font-cabinet font-medium px-3 py-1 border border-border"
              >
                {tag}
              </Badge>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="https://github.com/saimounish03"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="about.github.link"
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-secondary hover:border-primary/40 hover:text-primary transition-all duration-200 text-sm font-cabinet font-medium text-muted-foreground"
            >
              <Github className="w-4 h-4" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/yerramsetty-sai-mounish-1841b732b/"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="about.linkedin.link"
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-secondary hover:border-[#0A66C2]/40 hover:text-[#0A66C2] transition-all duration-200 text-sm font-cabinet font-medium text-muted-foreground"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

// ─── Education ────────────────────────────────────────────────────────────────

function Education() {
  const coursework = [
    "Data Structures & Algorithms",
    "Object-Oriented Programming",
    "Database Management Systems",
    "Operating Systems",
    "Computer Networks",
  ];

  return (
    <Section
      id="education"
      data-ocid="education.section"
      className="section-divider bg-secondary/20"
    >
      <SectionHeading icon={GraduationCap} label="Education" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <Card className="bg-card border-border shadow-card overflow-hidden card-hover">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-foreground">
                    Bachelor of Technology
                  </h3>
                  <p className="text-accent font-cabinet font-semibold mt-0.5">
                    Computer Science &amp; Engineering
                  </p>
                  <p className="text-muted-foreground text-sm mt-1">
                    KL University, India
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-start md:items-end gap-2">
                <Badge className="bg-primary/10 text-primary border-primary/20 font-cabinet font-bold text-sm px-3">
                  CGPA: 8.9
                </Badge>
                <span className="text-muted-foreground text-sm font-cabinet">
                  2023 – 2027
                </span>
              </div>
            </div>

            <Separator className="my-6 bg-border" />

            <div>
              <p className="text-sm font-cabinet font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                Relevant Coursework
              </p>
              <div className="flex flex-wrap gap-2">
                {coursework.map((course) => (
                  <Badge
                    key={course}
                    variant="secondary"
                    className="text-xs font-medium px-3 py-1.5 border border-border"
                  >
                    {course}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </Section>
  );
}

// ─── Skills ───────────────────────────────────────────────────────────────────

const skillColorMap: Record<string, string> = {
  gold: "bg-primary/10 text-primary border-primary/20",
  teal: "bg-accent/10 text-accent border-accent/20",
  accent: "bg-chart-3/10 text-chart-3 border-chart-3/20",
  muted: "bg-secondary text-secondary-foreground border-border",
};

function Skills() {
  return (
    <Section id="skills" data-ocid="skills.section" className="section-divider">
      <SectionHeading icon={Code2} label="Technical Skills" />

      <div className="grid sm:grid-cols-2 gap-6">
        {SKILL_GROUPS.map((group, i) => (
          <motion.div
            key={group.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <Card className="bg-card border-border shadow-card h-full card-hover">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className={`p-2 rounded-lg ${skillColorMap[group.color]} border`}
                  >
                    <group.icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-cabinet font-semibold text-foreground text-sm uppercase tracking-wider">
                    {group.label}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className={`text-xs font-medium px-3 py-1.5 border ${skillColorMap[group.color]}`}
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

// ─── Experience ───────────────────────────────────────────────────────────────

function Experience() {
  return (
    <Section
      id="experience"
      data-ocid="experience.section"
      className="section-divider bg-secondary/20"
    >
      <SectionHeading icon={Briefcase} label="Experience" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <Card className="bg-card border-border shadow-card card-hover overflow-hidden">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#4285F4]/10 border border-[#4285F4]/20 flex items-center justify-center flex-shrink-0">
                  <SiGoogle className="w-6 h-6 text-[#4285F4]" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-foreground">
                    Android Developer Virtual Internship
                  </h3>
                  <p className="text-primary font-cabinet font-semibold mt-0.5">
                    Google for Developers
                  </p>
                  <p className="text-muted-foreground text-sm mt-1">
                    Supported by AICTE &amp; EduSkills
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-start md:items-end gap-2">
                <Badge
                  variant="outline"
                  className="text-xs font-cabinet font-medium border-border"
                >
                  April 2025 – June 2025
                </Badge>
                <span className="text-xs text-muted-foreground font-cabinet">
                  10 weeks
                </span>
              </div>
            </div>

            <Separator className="my-6 bg-border" />

            <p className="text-muted-foreground leading-relaxed">
              Successfully completed a{" "}
              <span className="text-foreground font-medium">10-week</span>{" "}
              Android Developer Virtual Internship supported by Google for
              Developers, AICTE, and EduSkills. Gained hands-on experience with
              Android development tools and best practices.
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </Section>
  );
}

// ─── Projects ─────────────────────────────────────────────────────────────────

function Projects() {
  const ocids = ["projects.item.1", "projects.item.2"];

  return (
    <Section
      id="projects"
      data-ocid="projects.section"
      className="section-divider"
    >
      <SectionHeading icon={FolderKanban} label="Projects" />

      <div className="grid md:grid-cols-2 gap-6">
        {PROJECTS.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: i * 0.12 }}
            data-ocid={ocids[i]}
          >
            <Card className="bg-card border-border shadow-card h-full card-hover flex flex-col">
              <CardContent className="p-6 flex flex-col h-full">
                <div className="flex items-start gap-3 mb-4">
                  <span className="text-3xl leading-none mt-1">
                    {project.icon}
                  </span>
                  <h3 className="font-display text-lg font-bold text-foreground leading-snug">
                    {project.title}
                  </h3>
                </div>

                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                <ul className="space-y-2 mb-5 flex-1">
                  {project.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex gap-2 text-sm text-muted-foreground"
                    >
                      <span className="text-primary mt-1 flex-shrink-0">▸</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {project.tech.map((t) => (
                    <Badge
                      key={t}
                      className="text-xs bg-primary/8 text-primary border-primary/15 font-medium px-2.5 py-1"
                    >
                      {t}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

// ─── Certifications ───────────────────────────────────────────────────────────

function Certifications() {
  const ocids = ["certifications.item.1", "certifications.item.2"];

  return (
    <Section
      id="certifications"
      data-ocid="certifications.section"
      className="section-divider bg-secondary/20"
    >
      <SectionHeading icon={Award} label="Certifications" />

      <div className="grid sm:grid-cols-2 gap-6">
        {CERTIFICATIONS.map((cert, i) => (
          <motion.a
            key={cert.name}
            href={cert.href}
            target="_blank"
            rel="noopener noreferrer"
            data-ocid={ocids[i]}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl"
          >
            <Card className="bg-card border-border shadow-card card-hover hover:border-primary/30 hover:shadow-glow transition-all duration-300">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-3xl flex-shrink-0">
                  {cert.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-display font-bold text-foreground text-lg leading-snug">
                    {cert.name}
                  </h3>
                  <p className="text-muted-foreground text-sm font-cabinet mt-1">
                    Issued by {cert.issuer}
                  </p>
                  <div className="flex items-center gap-3 mt-2">
                    <Badge
                      variant="outline"
                      className="text-xs text-primary border-primary/20 bg-primary/5"
                    >
                      Certified
                    </Badge>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <ExternalLink className="w-3 h-3" />
                      View Badge
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.a>
        ))}
      </div>
    </Section>
  );
}

// ─── Coding Profiles ──────────────────────────────────────────────────────────

function CodingProfiles() {
  const ocids = [
    "coding_profiles.item.1",
    "coding_profiles.item.2",
    "coding_profiles.item.3",
  ];

  return (
    <Section
      id="coding-profiles"
      data-ocid="coding_profiles.section"
      className="section-divider"
    >
      <SectionHeading icon={Trophy} label="Coding Profiles" />

      <div className="grid sm:grid-cols-3 gap-6">
        {CODING_PROFILES.map((profile, i) => (
          <motion.a
            key={profile.name}
            href={profile.href}
            target="_blank"
            rel="noopener noreferrer"
            data-ocid={ocids[i]}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -4, scale: 1.02 }}
            className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl"
          >
            <Card className="bg-card border-border shadow-card h-full transition-all duration-300 hover:border-primary/30 hover:shadow-glow">
              <CardContent className="p-6 text-center flex flex-col items-center gap-3">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center border-2 border-border"
                  style={{ backgroundColor: `${profile.color}18` }}
                >
                  <profile.icon
                    className="w-7 h-7"
                    style={{ color: profile.color }}
                  />
                </div>
                <div>
                  <h3 className="font-display font-bold text-foreground text-lg">
                    {profile.name}
                  </h3>
                  <p className="text-muted-foreground text-xs font-cabinet mt-1">
                    {profile.description}
                  </p>
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground mt-auto">
                  <ExternalLink className="w-3 h-3" />
                  <span>View Profile</span>
                </div>
              </CardContent>
            </Card>
          </motion.a>
        ))}
      </div>
    </Section>
  );
}

// ─── Interests ────────────────────────────────────────────────────────────────

function Interests() {
  const interests = [
    { name: "Photography & Editing", icon: "📸" },
    { name: "Video Editing", icon: "🎬" },
  ];

  return (
    <Section
      id="interests"
      data-ocid="interests.section"
      className="section-divider bg-secondary/20"
    >
      <SectionHeading icon={Heart} label="Interests" />

      <div className="flex flex-wrap gap-4">
        {interests.map((interest, i) => (
          <motion.div
            key={interest.name}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <Card className="bg-card border-border shadow-card card-hover">
              <CardContent className="px-6 py-4 flex items-center gap-3">
                <span className="text-2xl">{interest.icon}</span>
                <span className="font-cabinet font-semibold text-foreground">
                  {interest.name}
                </span>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, message } = form;
    if (!name.trim() || !email.trim() || !message.trim()) return;

    // Build WhatsApp message
    const waText = encodeURIComponent(
      `Hi Sai Mounish! I'm ${name} (${email}).\n\n${message}`,
    );
    const waUrl = `https://wa.me/917993564378?text=${waText}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <Section
      id="contact"
      data-ocid="contact.section"
      className="section-divider bg-secondary/20"
    >
      <SectionHeading icon={MessageCircle} label="Contact Me" />

      <div className="grid md:grid-cols-5 gap-12">
        {/* Left: info */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="md:col-span-2 flex flex-col gap-6"
        >
          <p className="text-muted-foreground text-lg leading-relaxed">
            Have a project in mind, want to collaborate, or just say hello? Fill
            the form and your message will reach me on WhatsApp instantly.
          </p>

          <div className="space-y-4">
            <a
              href="mailto:2300033138cseelge@gmail.com"
              data-ocid="contact.email.link"
              className="flex items-center gap-3 group text-muted-foreground hover:text-primary transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Mail className="w-4 h-4 text-primary" />
              </div>
              <div>
                <p className="text-xs font-cabinet font-semibold uppercase tracking-wider text-muted-foreground">
                  Email
                </p>
                <p className="text-sm font-medium text-foreground">
                  2300033138cseelge@gmail.com
                </p>
              </div>
            </a>

            <a
              href="https://wa.me/917993564378"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="contact.whatsapp.link"
              className="flex items-center gap-3 group text-muted-foreground hover:text-[#25D366] transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-[#25D366]/10 border border-[#25D366]/20 flex items-center justify-center group-hover:bg-[#25D366]/20 transition-colors">
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
              </div>
              <div>
                <p className="text-xs font-cabinet font-semibold uppercase tracking-wider text-muted-foreground">
                  WhatsApp
                </p>
                <p className="text-sm font-medium text-foreground">
                  +91 7993564378
                </p>
              </div>
            </a>
          </div>
        </motion.div>

        {/* Right: form */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="md:col-span-3"
        >
          <Card className="bg-card border-border shadow-card">
            <CardContent className="p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  data-ocid="contact.success_state"
                  className="flex flex-col items-center justify-center py-12 text-center gap-4"
                >
                  <div className="w-16 h-16 rounded-full bg-[#25D366]/15 border border-[#25D366]/30 flex items-center justify-center">
                    <MessageCircle className="w-8 h-8 text-[#25D366]" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-foreground">
                    Message sent to WhatsApp!
                  </h3>
                  <p className="text-muted-foreground text-sm max-w-xs">
                    A WhatsApp chat with the pre-filled message was opened. Sai
                    Mounish will reply shortly.
                  </p>
                  <button
                    type="button"
                    data-ocid="contact.secondary_button"
                    onClick={() => setSubmitted(false)}
                    className="mt-2 text-sm text-primary underline underline-offset-4 hover:no-underline transition-all"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  data-ocid="contact.form"
                >
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-name"
                        className="text-xs font-cabinet font-semibold uppercase tracking-wider text-muted-foreground"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Name"
                        data-ocid="contact.input"
                        className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 transition-all"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-email"
                        className="text-xs font-cabinet font-semibold uppercase tracking-wider text-muted-foreground"
                      >
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        data-ocid="contact.email.input"
                        className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-message"
                      className="text-xs font-cabinet font-semibold uppercase tracking-wider text-muted-foreground"
                    >
                      Your Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Write your message here..."
                      data-ocid="contact.textarea"
                      className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    data-ocid="contact.submit_button"
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-primary text-primary-foreground font-cabinet font-semibold text-sm hover:bg-primary/90 shadow-glow hover:shadow-glow transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Send className="w-4 h-4" />
                    Send via WhatsApp
                  </button>

                  <p className="text-center text-xs text-muted-foreground">
                    Clicking send will open WhatsApp with your message
                    pre-filled.
                  </p>
                </form>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </Section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background py-8 px-4">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <span className="font-display font-bold text-gradient-gold text-base">
            YSM
          </span>
          <span className="text-border">·</span>
          <span>Yerramsetty Sai Mounish</span>
        </div>
        <div className="flex items-center gap-1">
          <span>© {year} Yerramsetty Sai Mounish. All rights reserved.</span>
        </div>
        <div className="flex items-center gap-4">
          <a
            href="mailto:2300033138cseelge@gmail.com"
            className="flex items-center gap-1.5 hover:text-primary transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Email</span>
          </a>
          <a
            href="https://github.com/saimounish03"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-primary transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>
          <a
            href="https://www.linkedin.com/in/yerramsetty-sai-mounish-1841b732b/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-[#0A66C2] transition-colors"
          >
            <Linkedin className="w-3.5 h-3.5" />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

// ─── Welcome Splash ───────────────────────────────────────────────────────────

function WelcomeSplash({ onDismiss }: { onDismiss: () => void }) {
  const [showHint, setShowHint] = useState(false);

  // Delay the hint text so name fades in first
  useEffect(() => {
    const t = setTimeout(() => setShowHint(true), 1800);
    return () => clearTimeout(t);
  }, []);

  return (
    <motion.div
      key="splash"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
      onClick={onDismiss}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "#000000",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        userSelect: "none",
      }}
    >
      {/* Subtle radial glow behind text */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(100,180,255,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "1.5rem",
          padding: "2rem",
          textAlign: "center",
        }}
      >
        {/* Welcome heading */}
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
          style={{
            color: "#ffffff",
            fontSize: "clamp(4rem, 14vw, 10rem)",
            fontFamily: "var(--font-display, serif)",
            fontWeight: 900,
            lineHeight: 1.0,
            letterSpacing: "-0.03em",
            textShadow: "0 0 80px rgba(100,180,255,0.2)",
            margin: 0,
          }}
        >
          Welcome
        </motion.h1>

        {/* Click hint with pulsing dot */}
        <AnimatePresence>
          {showHint && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              style={{
                marginTop: "2.5rem",
                display: "flex",
                alignItems: "center",
                gap: "0.6rem",
              }}
            >
              <motion.span
                animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
                transition={{
                  duration: 1.4,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
                style={{
                  display: "inline-block",
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: "rgba(100,180,255,0.8)",
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  color: "rgba(255,255,255,0.35)",
                  fontSize: "clamp(0.7rem, 1.8vw, 0.8rem)",
                  fontFamily: "var(--font-cabinet, sans-serif)",
                  fontWeight: 400,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                }}
              >
                Click anywhere to continue
              </span>
              <motion.span
                animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
                transition={{
                  duration: 1.4,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                  delay: 0.7,
                }}
                style={{
                  display: "inline-block",
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: "rgba(100,180,255,0.8)",
                  flexShrink: 0,
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <>
      <AnimatePresence>
        {showSplash && <WelcomeSplash onDismiss={() => setShowSplash(false)} />}
      </AnimatePresence>

      <div className="min-h-screen bg-background text-foreground">
        <ParticleBackground />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Education />
          <Skills />
          <Experience />
          <Projects />
          <Certifications />
          <CodingProfiles />
          <Interests />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
