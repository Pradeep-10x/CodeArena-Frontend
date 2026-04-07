"use client";
import { useRouter } from "next/navigation";
import Image from "next/image";
import LabelButton from "@/components/ui/LabelButton";
import { useState } from "react";
import { Twitter, Instagram, Linkedin, ChevronLeft, ChevronRight, Zap, Users, BookOpen, Trophy } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

const Page = () => {
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [testimonialPage, setTestimonialPage] = useState(0);

  const testimonials = [
    {
      text: "Custom challenges with friends are so much fun! It's the best way to learn and compete in a friendly way.",
      name: "Emily T.",
      role: "Coding Enthusiast",
      image: "/emily.svg",
    },
    {
      text: "Code Clash transformed my coding practice. The challenges are engaging and push my limits!",
      name: "David M.",
      role: "Junior Developer",
      image: "/david.svg",
    },
    {
      text: "The instant feedback after each battle helped me understand my mistakes and grow as a programmer.",
      name: "Nina G.",
      role: "Machine Learning Intern",
      image: "/nina.svg",
    },
    {
      text: "Custom challenges with friends are so much fun! It's the best way to learn and compete in a friendly way.",
      name: "Emily T.",
      role: "Coding Enthusiast",
      image: "/emily.svg",
    },
    {
      text: "Code Clash transformed my coding practice. The challenges are engaging and push my limits!",
      name: "David M.",
      role: "Junior Developer",
      image: "/david.svg",
    },
    {
      text: "The instant feedback after each battle helped me understand my mistakes and grow as a programmer.",
      name: "Nina G.",
      role: "Machine Learning Intern",
      image: "/nina.svg",
    },
  ];

  const features = [
    {
      icon: Zap,
      title: "Coding Challenges",
      description: "Solve challenges tailored for all skill levels, from beginner to advanced.",
      image: "/box1.svg",
      accent: "neon",
    },
    {
      icon: BookOpen,
      title: "Tutorials",
      description: "Master concepts with interactive tutorials and expert-guided paths.",
      image: "/box2.svg",
      accent: "cyan",
    },
    {
      icon: Users,
      title: "Community",
      description: "Join a thriving community of passionate programmers.",
      image: "/box3.svg",
      accent: "amber",
    },
    {
      icon: Trophy,
      title: "Leaderboards",
      description: "Climb the ranks as you compete with coders worldwide.",
      image: "/box4.svg",
      accent: "coral",
    },
  ];

  const nextTestimonials = () => {
    setTestimonialPage((prev) => (prev + 1) % 2);
  };

  const previousTestimonials = () => {
    setTestimonialPage((prev) => (prev - 1 + 2) % 2);
  };

  const accentColor: Record<string, string> = {
    neon: "text-neon border-neon/20 bg-neon/5",
    cyan: "text-cyan border-cyan/20 bg-cyan/5",
    amber: "text-amber border-amber/20 bg-amber/5",
    coral: "text-coral border-coral/20 bg-coral/5",
  };

  const accentGlow: Record<string, string> = {
    neon: "group-hover:shadow-[0_0_30px_rgba(0,255,194,0.1)]",
    cyan: "group-hover:shadow-[0_0_30px_rgba(0,212,255,0.1)]",
    amber: "group-hover:shadow-[0_0_30px_rgba(255,170,0,0.1)]",
    coral: "group-hover:shadow-[0_0_30px_rgba(255,51,102,0.1)]",
  };

  return (
    <div className="bg-void min-h-screen overflow-x-hidden">
      {/* ═══ NAVBAR ═══ */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border-void/50 bg-void/80 backdrop-blur-xl">
        <div className="flex items-center justify-between w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex-shrink-0">
            <Image
              src="/logo.svg"
              alt="CodeArena"
              width={140}
              height={35}
              className="p-1"
              priority
            />
          </div>

          <button
            className="md:hidden text-text-secondary hover:text-text-primary transition-colors p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

          <ul className="hidden md:flex items-center gap-6 lg:gap-8">
            {["Home", "Features", "About", "Contact"].map((item) => (
              <li key={item}>
                <Link
                  href={`#${item.toLowerCase() === "contact" ? "footer" : item.toLowerCase() === "home" ? "home" : item.toLowerCase()}`}
                  className="text-text-secondary hover:text-text-primary text-sm font-mono uppercase tracking-wider transition-colors duration-200"
                >
                  {item}
                </Link>
              </li>
            ))}
            <li>
              <LabelButton
                variant="filled"
                customSize={{ width: "120px", height: "36px" }}
                onClick={() => router.push("/get-started")}
              >
                Join Us
              </LabelButton>
            </li>
          </ul>
        </div>
      </nav>

      {/* ═══ MOBILE MENU ═══ */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden fixed top-[57px] left-0 right-0 bg-void-deep/95 backdrop-blur-xl border-b border-border-void z-40 p-4"
        >
          <ul className="flex flex-col gap-1">
            {[
              { label: "Home", href: "#home" },
              { label: "Features", href: "#features" },
              { label: "About", href: "#about" },
              { label: "Contact", href: "#footer" },
            ].map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="block py-3 px-4 text-text-secondary hover:text-text-primary hover:bg-surface/50 rounded-lg font-mono text-sm uppercase tracking-wider transition-all"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="mt-2 px-4">
              <LabelButton
                variant="filled"
                customSize={{ width: "100%", height: "40px" }}
                onClick={() => router.push("/get-started")}
              >
                Join Us
              </LabelButton>
            </li>
          </ul>
        </motion.div>
      )}

      {/* ═══ HERO SECTION ═══ */}
      <section id="home" className="relative min-h-screen flex items-center pt-16">
        {/* Background layers */}
        <div className="absolute inset-0 bg-dot-grid opacity-40" />
        <div className="absolute inset-0 gradient-mesh" />
        {/* Decorative line */}
        <div className="absolute top-1/4 right-0 w-px h-1/2 bg-gradient-to-b from-transparent via-neon/20 to-transparent hidden lg:block" />

        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-20 gap-12">
          <motion.div
            className="flex-1 max-w-2xl"
            initial="hidden"
            animate="visible"
          >
            <motion.div
              custom={0}
              variants={fadeUp}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-pill bg-neon/5 border border-neon/20 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-neon animate-pulse-neon" />
              <span className="text-neon text-xs font-mono uppercase tracking-widest">
                Live Arena
              </span>
            </motion.div>

            <motion.h1
              custom={1}
              variants={fadeUp}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-text-primary mb-6 leading-[1.1] tracking-tight font-body"
            >
              Conquer Every{" "}
              <span className="text-neon text-glow">Challenge</span>
            </motion.h1>

            <motion.p
              custom={2}
              variants={fadeUp}
              className="text-text-secondary text-lg sm:text-xl mb-10 max-w-lg leading-relaxed font-body"
            >
              The ultimate platform for coding enthusiasts to learn, compete, and
              grow. Real-time battles, curated challenges, and a global leaderboard.
            </motion.p>

            <motion.div custom={3} variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
              <LabelButton
                variant="filled"
                customSize={{ width: "200px", height: "52px" }}
                className="w-full sm:w-[200px]"
                onClick={() => router.push("/get-started")}
              >
                Get Started
              </LabelButton>
              <LabelButton
                variant="outlined"
                customSize={{ width: "200px", height: "52px" }}
                className="w-full sm:w-[200px]"
                onClick={() => {
                  document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Learn More
              </LabelButton>
            </motion.div>

            {/* Stats row */}
            <motion.div
              custom={4}
              variants={fadeUp}
              className="flex gap-8 mt-12 pt-8 border-t border-border-void/50"
            >
              {[
                { value: "10K+", label: "Coders" },
                { value: "500+", label: "Challenges" },
                { value: "200+", label: "Contests" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl sm:text-3xl font-bold text-neon font-mono">
                    {stat.value}
                  </div>
                  <div className="text-text-muted text-xs font-mono uppercase tracking-wider mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex-1 relative hidden md:flex justify-center"
          >
            <div className="relative">
              <div className="absolute -inset-8 bg-neon/5 rounded-3xl blur-3xl" />
              <Image
                src="/illustration1.svg"
                alt="Developer working"
                width={500}
                height={420}
                className="w-full max-w-lg h-auto relative z-10 drop-shadow-2xl"
                priority
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══ FEATURES SECTION ═══ */}
      <section id="features" className="relative py-24 sm:py-32">
        <div className="divider-glow mb-24" />
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-neon text-xs font-mono uppercase tracking-[0.3em] mb-4 block">
              Why Choose Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-text-primary font-body">
              Built for{" "}
              <span className="text-neon">competitive</span> minds
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className={`group glass-card p-6 sm:p-8 flex flex-col justify-between min-h-[320px] ${accentGlow[feature.accent]} transition-shadow duration-500`}
                >
                  <div>
                    <div className={`inline-flex items-center justify-center w-10 h-10 rounded-lg border mb-5 ${accentColor[feature.accent]}`}>
                      <Icon size={20} />
                    </div>
                    <h3 className="text-xl font-bold text-text-primary mb-3 font-body">
                      {feature.title}
                    </h3>
                    <p className="text-text-secondary text-sm leading-relaxed max-w-sm font-body">
                      {feature.description}
                    </p>
                  </div>
                  <div className="flex justify-center mt-6 opacity-80 group-hover:opacity-100 transition-opacity duration-500">
                    <Image
                      src={feature.image}
                      alt={feature.title}
                      width={200}
                      height={200}
                      className="w-[140px] sm:w-[200px] h-auto object-contain group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══ TESTIMONIALS SECTION ═══ */}
      <section id="about" className="relative py-24 sm:py-32">
        <div className="divider-glow mb-24" />
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-neon text-xs font-mono uppercase tracking-[0.3em] mb-4 block">
              Testimonials
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-text-primary font-body">
              What coders say about{" "}
              <span className="text-neon">CodeArena</span>
            </h2>
          </motion.div>

          <div className="relative">
            {/* Navigation arrows */}
            <button
              onClick={previousTestimonials}
              className="absolute -left-2 sm:-left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-surface border border-border-void flex items-center justify-center hover:border-neon/30 hover:bg-surface-hover transition-all disabled:opacity-30"
              aria-label="Previous testimonials"
              disabled={testimonialPage === 0}
            >
              <ChevronLeft size={18} className="text-text-secondary" />
            </button>

            <div className="overflow-hidden mx-8 sm:mx-12">
              <div
                className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ transform: `translateX(-${testimonialPage * 100}%)` }}
              >
                {[0, 1].map((pageIndex) => (
                  <div key={pageIndex} className="min-w-full px-1">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                      {testimonials
                        .slice(pageIndex * 3, (pageIndex + 1) * 3)
                        .map((testimonial, index) => (
                          <div
                            key={index}
                            className="glass-card p-6 sm:p-8 flex flex-col items-center text-center group"
                          >
                            <div className="text-neon/30 text-5xl font-mono mb-4 leading-none select-none">
                              &ldquo;
                            </div>
                            <p className="text-text-secondary text-sm leading-relaxed mb-6 font-body flex-1">
                              {testimonial.text}
                            </p>
                            <div className="w-14 h-14 relative mb-4 rounded-full overflow-hidden ring-2 ring-border-void group-hover:ring-neon/30 transition-all">
                              <Image
                                src={testimonial.image}
                                alt={testimonial.name}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <h3 className="text-text-primary font-bold text-sm font-body">
                              {testimonial.name}
                            </h3>
                            <p className="text-text-muted text-xs font-mono mt-1 uppercase tracking-wider">
                              {testimonial.role}
                            </p>
                          </div>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={nextTestimonials}
              className="absolute -right-2 sm:-right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-surface border border-border-void flex items-center justify-center hover:border-neon/30 hover:bg-surface-hover transition-all disabled:opacity-30"
              aria-label="Next testimonials"
              disabled={testimonialPage === 1}
            >
              <ChevronRight size={18} className="text-text-secondary" />
            </button>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {[0, 1].map((index) => (
                <button
                  key={index}
                  onClick={() => setTestimonialPage(index)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    index === testimonialPage
                      ? "w-8 bg-neon"
                      : "w-1.5 bg-border-void hover:bg-border-glow"
                  }`}
                  aria-label={`Go to testimonial page ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CTA SECTION ═══ */}
      <section className="relative py-24 sm:py-32">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl overflow-hidden border border-border-void">
            {/* Background */}
            <div className="absolute inset-0 gradient-mesh opacity-80" />
            <div className="absolute inset-0 bg-dot-grid opacity-20" />

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between p-8 md:p-12 lg:p-16 gap-8">
              <div className="hidden md:block flex-1">
                <Image
                  height={250}
                  width={300}
                  src="/coding1.svg"
                  alt="Coding illustration"
                  className="w-full max-w-[250px] mx-auto opacity-80"
                />
              </div>

              <div className="flex flex-col justify-center items-center flex-1 text-center">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary mb-4 font-body">
                  Ready to{" "}
                  <span className="text-neon text-glow">compete?</span>
                </h2>
                <p className="text-text-secondary text-base md:text-lg mb-8 max-w-sm font-body">
                  Join the arena. Challenge the best. Sharpen your skills.
                </p>
                <LabelButton
                  variant="filled"
                  customSize={{ width: "200px", height: "48px" }}
                  onClick={() => router.push("/get-started")}
                >
                  Join Now
                </LabelButton>
              </div>

              <div className="hidden md:block flex-1">
                <Image
                  src="/coding2.svg"
                  alt="Ready to code"
                  width={200}
                  height={100}
                  className="w-full max-w-[200px] mx-auto opacity-80"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer id="footer" className="border-t border-border-void/50 bg-void-deep">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            <div className="space-y-6">
              <h2 className="text-lg font-bold font-mono text-neon tracking-wider">
                CODEARENA
              </h2>
              <p className="text-text-muted text-sm font-body leading-relaxed">
                The competitive coding platform built for ambitious developers.
              </p>
              <div className="flex space-x-3">
                {[
                  { icon: Twitter, href: "https://twitter.com" },
                  { icon: Instagram, href: "https://instagram.com" },
                  { icon: Linkedin, href: "https://linkedin.com" },
                ].map(({ icon: Icon, href }) => (
                  <Link
                    key={href}
                    href={href}
                    className="w-9 h-9 rounded-lg bg-surface border border-border-void flex items-center justify-center hover:border-neon/30 hover:text-neon transition-all text-text-muted"
                  >
                    <Icon size={16} />
                  </Link>
                ))}
              </div>
            </div>

            {[
              {
                title: "Platform",
                links: [
                  { label: "About Us", href: "/about" },
                  { label: "Guidelines", href: "/guidelines" },
                  { label: "Blogs", href: "/blogs" },
                  { label: "Services", href: "/services" },
                ],
              },
              {
                title: "Support",
                links: [
                  { label: "FAQs", href: "/faqs" },
                  { label: "Contact Us", href: "/contact" },
                ],
              },
              {
                title: "Legal",
                links: [
                  { label: "Terms & Conditions", href: "/terms" },
                  { label: "Privacy Policy", href: "/privacy" },
                ],
              },
            ].map((section) => (
              <div key={section.title} className="space-y-4">
                <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-text-muted mb-6">
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-text-secondary hover:text-text-primary text-sm font-body transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="divider-glow mb-6" />
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-text-muted text-xs font-mono">
              © 2025 CodeArena. All Rights Reserved
            </p>
            <p className="text-text-muted text-xs font-mono">
              Made with <span className="text-coral">♥</span> by Kartikay
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Page;
