import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  MapPin,
  Download,
  ExternalLink,
  Code2,
  Database,
  BarChart3,
  Sparkles,
  Award,
  Briefcase,
  GraduationCap,
  Send,
  Menu,
  X,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react';
import Background3D from './components/Background3D';
import {
  PROFILE,
  SKILLS,
  PROJECTS,
  TIMELINE,
  CERTIFICATIONS,
  DASHBOARD_TABS,
} from './data/portfolioData';

const Linkedin = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function App() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [activeTab, setActiveTab] = useState(DASHBOARD_TABS[0].id);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Typing animation
  useEffect(() => {
    const currentRole = PROFILE.typingRoles[roleIndex];
    const speed = isDeleting ? 45 : 85;
    const timer = setTimeout(() => {
      if (!isDeleting && typedText.length < currentRole.length) {
        setTypedText(currentRole.slice(0, typedText.length + 1));
      } else if (!isDeleting && typedText.length === currentRole.length) {
        setTimeout(() => setIsDeleting(true), 1200);
      } else if (isDeleting && typedText.length > 0) {
        setTypedText(currentRole.slice(0, typedText.length - 1));
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % PROFILE.typingRoles.length);
      }
    }, speed);
    return () => clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex]);

  const currentDashboard =
    DASHBOARD_TABS.find((t) => t.id === activeTab) || DASHBOARD_TABS[0];

  const handleDownloadResume = () => {
    const resumeText = [
      `${PROFILE.name} — ${PROFILE.role}`,
      `Email: ${PROFILE.email} | Phone: ${PROFILE.phone}`,
      `GitHub: ${PROFILE.github} | LinkedIn: ${PROFILE.linkedin}`,
      '',
      'SUMMARY',
      PROFILE.headline,
      '',
      'TECHNICAL SKILLS',
      SKILLS.map((s) => `${s.name} (${s.level}%)`).join(', '),
      '',
      'FEATURED PROJECTS',
      ...PROJECTS.map((p) => `- ${p.title}: ${p.description} [${p.tech.join(', ')}]`),
      '',
      'EDUCATION',
      'B.E / B.Tech — D. Y. Patil Agriculture & Technical University (2023–2027, GPA: 5.90)',
      '12th: 51% (2023) | 10th: 70.40% (2021)',
    ].join('\n');

    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Sahil_Khot_Data_Analyst_Resume.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.open(`mailto:${PROFILE.email}?subject=${subject}&body=${body}`, '_blank');
    setFormState({ name: '', email: '', message: '' });
    setTimeout(() => setFormSubmitted(false), 4000);
  };

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Dashboard', href: '#dashboard' },
    { label: 'Timeline', href: '#timeline' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#030712] via-[#0a0f24] to-[#050816] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
      <Background3D />

      {/* Top Navigation */}
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-xl bg-[#030712]/70 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <a
            href="#hero"
            className="text-lg font-bold tracking-tight bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent"
          >
            SAHIL KHOT<span className="text-cyan-400">.</span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm text-slate-300">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-cyan-300 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/15 hover:border-cyan-400/50 hover:bg-cyan-500/10 transition-all text-xs font-medium"
            >
              <Code2 className="w-3.5 h-3.5 text-cyan-400" />
              GitHub
            </a>
          </nav>

          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden p-2 rounded-lg bg-white/5 border border-white/10 text-slate-200"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#050816]/95 border-b border-white/10 px-6 py-4 space-y-3"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-sm text-slate-300 hover:text-cyan-300 py-1"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-cyan-300 pt-1"
              >
                <Code2 className="w-4 h-4" /> GitHub (sahil9118)
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="max-w-7xl mx-auto px-5 sm:px-8 pt-24 pb-20 space-y-28">
        {/* 1. HERO SECTION */}
        <section id="hero" className="min-h-[82vh] flex flex-col justify-center py-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/30 text-cyan-300 text-xs font-medium tracking-wide">
              <Sparkles className="w-3.5 h-3.5" />
              Available for Data Analyst & BI Roles
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent">
                {PROFILE.name}
              </span>
            </h1>

            <div className="text-xl sm:text-2xl font-semibold text-slate-200 h-9 flex items-center">
              <span className="text-cyan-400 mr-2">&gt;</span>
              <span>{typedText}</span>
              <span className="ml-1 w-0.5 h-6 bg-cyan-400 animate-pulse" />
            </div>

            <p className="text-slate-300/90 text-base sm:text-lg leading-relaxed max-w-2xl">
              {PROFILE.headline}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={handleDownloadResume}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-semibold shadow-lg shadow-cyan-500/20 transition-all hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </button>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/15 hover:border-purple-400/50 hover:bg-purple-500/10 text-slate-100 font-semibold transition-all hover:-translate-y-0.5"
              >
                View Projects
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>

            <div className="flex items-center gap-4 pt-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400/50 hover:text-cyan-300 transition-all"
                aria-label="GitHub"
              >
                <Code2 className="w-5 h-5" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-blue-400/50 hover:text-blue-300 transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-purple-400/50 hover:text-purple-300 transition-all"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          {/* Animated Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-14"
          >
            {[
              { label: 'Analytics Projects', value: '8+' },
              { label: 'Core Data Tools', value: '12+' },
              { label: 'BI Dashboards', value: '5+' },
              { label: 'Focus', value: 'Python & SQL' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="p-5 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/10 hover:border-cyan-400/40 transition-colors"
              >
                <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-cyan-300 to-purple-400 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-slate-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </section>

        {/* 2. ABOUT ME */}
        <motion.section
          id="about"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="space-y-8"
        >
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold">
              About <span className="text-cyan-400">Me</span>
            </h2>
            <p className="text-slate-400 mt-2">
              Data-driven problem solver focused on clarity, accuracy, and business impact.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2 p-7 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/10 space-y-4">
              <h3 className="text-xl font-semibold text-white">Career Objective</h3>
              <p className="text-slate-300 leading-relaxed">
                I am an aspiring Data Analyst pursuing my B.E / B.Tech at D. Y. Patil Agriculture
                &amp; Technical University (2027). My goal is to help organizations turn raw
                operational and customer data into reliable KPIs, automated SQL workflows, and
                executive-ready Power BI dashboards.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {[
                  'Analytical Thinking',
                  'Data Storytelling',
                  'SQL Optimization',
                  'Dashboard Design',
                  'Problem Solving',
                ].map((strength) => (
                  <span
                    key={strength}
                    className="px-3 py-1 rounded-full text-xs bg-purple-500/15 border border-purple-400/30 text-purple-200"
                  >
                    {strength}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-7 rounded-2xl bg-gradient-to-br from-blue-900/30 to-purple-900/20 backdrop-blur-md border border-white/10 space-y-3">
              <GraduationCap className="w-7 h-7 text-cyan-400" />
              <h3 className="text-lg font-semibold">Education</h3>
              <p className="text-sm text-slate-200 font-medium">
                D. Y. Patil Agriculture &amp; Technical University
              </p>
              <p className="text-xs text-slate-400">B.E / B.Tech • 2027 • GPA 5.90</p>
              <p className="text-xs text-slate-400 pt-2 border-t border-white/10">
                12th: 51% (2023) • 10th: 70.40% (2021)
              </p>
            </div>
          </div>
        </motion.section>

        {/* 3. TECHNICAL SKILLS */}
        <motion.section
          id="skills"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="space-y-8"
        >
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold">
              Technical <span className="text-purple-400">Skills</span>
            </h2>
            <p className="text-slate-400 mt-2">
              Core tools and libraries I use for data cleaning, analysis, and visualization.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SKILLS.map((skill, idx) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.04 }}
                className="p-5 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/10 hover:border-cyan-400/40 transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <Code2 className="w-4 h-4 text-cyan-400" />
                    <span className="font-semibold text-slate-100">{skill.name}</span>
                  </div>
                  <span className="text-xs text-cyan-300 font-medium">{skill.level}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500"
                  />
                </div>
                <div className="text-[11px] text-slate-400 mt-2">{skill.category}</div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* 4. FEATURED PROJECTS */}
        <motion.section
          id="projects"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="space-y-8"
        >
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold">
              Featured <span className="text-cyan-400">Projects</span>
            </h2>
            <p className="text-slate-400 mt-2">
              Real-world analytics, BI dashboards, and AI-powered data tools.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {PROJECTS.map((project) => (
              <motion.div
                key={project.id}
                whileHover={{ y: -6 }}
                className="group rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/10 hover:border-cyan-400/40 overflow-hidden flex flex-col justify-between transition-all shadow-lg shadow-black/30"
              >
                <div>
                  <div
                    className={`h-32 bg-gradient-to-br ${project.gradient} p-5 flex items-end justify-between border-b border-white/10`}
                  >
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-black/40 border border-white/15 text-cyan-200">
                      {project.category}
                    </span>
                    <BarChart3 className="w-8 h-8 text-white/40 group-hover:text-cyan-300 transition-colors" />
                  </div>

                  <div className="p-6 space-y-3">
                    <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-400">
                      <span className="text-slate-200 font-medium">Problem: </span>
                      {project.problem}
                    </p>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {project.description}
                    </p>

                    <ul className="space-y-1.5 pt-1">
                      {project.features.map((feat) => (
                        <li
                          key={feat}
                          className="text-xs text-slate-300 flex items-center gap-2"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                          {feat}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 pt-3">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-md text-[11px] bg-white/5 border border-white/10 text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex items-center gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 hover:border-cyan-400/50 text-xs font-semibold transition-all"
                  >
                    <Code2 className="w-4 h-4" />
                    GitHub
                  </a>
                  <a
                    href={project.demo}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600/80 to-purple-600/80 hover:from-blue-500 hover:to-purple-500 text-xs font-semibold text-white transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* 5. INTERACTIVE DASHBOARD SHOWCASE */}
        <motion.section
          id="dashboard"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="space-y-8"
        >
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold">
              Dashboard <span className="text-purple-400">Showcase</span>
            </h2>
            <p className="text-slate-400 mt-2">
              Interactive analytics preview across revenue, sales, customer, delivery, and inventory KPIs.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-white/[0.04] backdrop-blur-xl border border-white/10 space-y-6">
            <div className="flex flex-wrap gap-2">
              {DASHBOARD_TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md shadow-cyan-500/20'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              {currentDashboard.kpis.map((kpi) => (
                <div
                  key={kpi.label}
                  className="p-5 rounded-2xl bg-[#050816]/70 border border-white/10"
                >
                  <div className="text-xs text-slate-400">{kpi.label}</div>
                  <div className="text-2xl font-bold text-white mt-1">{kpi.value}</div>
                  <div className="text-xs text-cyan-400 mt-1">{kpi.delta}</div>
                </div>
              ))}
            </div>

            <div className="p-5 rounded-2xl bg-[#050816]/70 border border-white/10">
              <div className="text-xs text-slate-400 mb-4">
                {currentDashboard.label} — Trend Breakdown
              </div>
              <div className="h-44 flex items-end justify-between gap-3">
                {currentDashboard.bars.map((bar) => (
                  <div key={bar.name} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                    <motion.div
                      key={`${currentDashboard.id}-${bar.name}`}
                      initial={{ height: 0 }}
                      animate={{ height: `${bar.value}%` }}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                      className="w-full max-w-[44px] rounded-t-lg bg-gradient-to-t from-blue-600 via-cyan-400 to-purple-400"
                    />
                    <span className="text-[11px] text-slate-400">{bar.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* 6. EXPERIENCE & EDUCATION TIMELINE */}
        <motion.section
          id="timeline"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="space-y-8"
        >
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold">
              Experience &amp; <span className="text-cyan-400">Education</span>
            </h2>
          </div>

          <div className="relative border-l border-white/15 pl-6 space-y-8 ml-3">
            {TIMELINE.map((item) => (
              <div key={item.title} className="relative">
                <span className="absolute -left-[33px] top-1.5 w-4 h-4 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 ring-4 ring-[#030712]" />
                <div className="p-6 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/10">
                  <div className="flex items-center gap-2 text-xs text-cyan-300 font-medium">
                    {item.type === 'experience' ? (
                      <Briefcase className="w-3.5 h-3.5" />
                    ) : (
                      <GraduationCap className="w-3.5 h-3.5" />
                    )}
                    {item.period}
                  </div>
                  <h3 className="text-lg font-semibold text-white mt-1">{item.title}</h3>
                  <div className="text-xs text-purple-300 mt-0.5">{item.subtitle}</div>
                  <p className="text-sm text-slate-300 mt-2">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* 7. CERTIFICATIONS */}
        <motion.section
          id="certifications"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="space-y-8"
        >
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold">
              <span className="text-purple-400">Certifications</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                className="p-6 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/10 hover:border-purple-400/40 transition-all space-y-3"
              >
                <Award className="w-7 h-7 text-cyan-400" />
                <h3 className="font-semibold text-white text-sm">{cert.title}</h3>
                <p className="text-xs text-slate-400">{cert.issuer}</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {cert.skills.map((s) => (
                    <span
                      key={s}
                      className="px-2 py-0.5 rounded text-[10px] bg-white/5 border border-white/10 text-slate-300"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* 8. CONTACT SECTION */}
        <motion.section
          id="contact"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="space-y-8"
        >
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold">
              Get in <span className="text-cyan-400">Touch</span>
            </h2>
            <p className="text-slate-400 mt-2">
              Open to Data Analyst internships, full-time roles, and analytics collaborations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-7 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/10 space-y-5">
              <div className="flex items-center gap-3 text-slate-200">
                <Mail className="w-5 h-5 text-cyan-400" />
                <a href={`mailto:${PROFILE.email}`} className="hover:text-cyan-300">
                  {PROFILE.email}
                </a>
              </div>
              <div className="flex items-center gap-3 text-slate-200">
                <Linkedin className="w-5 h-5 text-blue-400" />
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-300"
                >
                  linkedin.com/in/sahil-khot-2458b72ba
                </a>
              </div>
              <div className="flex items-center gap-3 text-slate-200">
                <Code2 className="w-5 h-5 text-purple-400" />
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-purple-300"
                >
                  github.com/sahil9118
                </a>
              </div>
              <div className="flex items-center gap-3 text-slate-200">
                <MapPin className="w-5 h-5 text-cyan-400" />
                <span>{PROFILE.location}</span>
              </div>
            </div>

            <form
              onSubmit={handleContactSubmit}
              className="p-7 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/10 space-y-4"
            >
              <input
                type="text"
                required
                placeholder="Your Name"
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#050816]/80 border border-white/10 focus:border-cyan-400 outline-none text-sm"
              />
              <input
                type="email"
                required
                placeholder="Your Email"
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#050816]/80 border border-white/10 focus:border-cyan-400 outline-none text-sm"
              />
              <textarea
                rows={4}
                required
                placeholder="Your Message..."
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#050816]/80 border border-white/10 focus:border-cyan-400 outline-none text-sm"
              />
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-semibold transition-all"
              >
                <Send className="w-4 h-4" />
                Send Message
              </button>
              {formSubmitted && (
                <div className="flex items-center gap-2 text-xs text-cyan-300 pt-1">
                  <CheckCircle2 className="w-4 h-4" />
                  Opening your email client to send the message!
                </div>
              )}
            </form>
          </div>
        </motion.section>
      </main>

      <footer className="border-t border-white/10 py-8 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} {PROFILE.name} •{' '}
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-cyan-300 hover:underline"
        >
          github.com/sahil9118
        </a>
      </footer>
    </div>
  );
}
