import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  FaCode,
  FaServer,
  FaDatabase,
  FaTools,
  FaCertificate,
  FaChevronDown,
  FaLayerGroup
} from 'react-icons/fa';
import { Helmet } from 'react-helmet-async';
import { trackProjectOpen } from '../analytics';

const CERTIFICATIONS = [
  {
    id: 'pd',
    title: 'Salesforce Certified Platform Developer',
    date: 'Oct 2026',
    focus: 'Apex, LWC & Custom Cloud Logic',
    targetTab: 'core',
    highlightSkills: ['Apex', 'JavaScript (ES6+)', 'HTML5 / CSS3']
  },
  {
    id: 'admin',
    title: 'Salesforce Certified Platform Administrator',
    date: 'Jul 2026',
    focus: 'Org Security, Automation & Service Cloud',
    targetTab: 'cloud',
    highlightSkills: ['Service Cloud', 'Salesforce CRM', 'Multi-Tenant SaaS']
  },
  {
    id: 'agentforce',
    title: 'Salesforce Certified Agentforce Specialist',
    date: 'Dec 2025',
    focus: 'AI Agents, Prompt Flows & Data Grounding',
    targetTab: 'ai',
    highlightSkills: ['OpenAI GPT-4o', 'LangChain']
  }
];

const FOCUS_PILLARS = [
  {
    label: 'Multi-Tenant SaaS',
    summary: 'Isolated school workspaces, configurable forms, document templates, and TOTP sign-in.'
  },
  {
    label: 'Salesforce Cloud',
    summary: 'Certified Apex, LWC, Service Cloud, and Agentforce solutions.'
  },
  {
    label: 'Desktop & Ops Systems',
    summary: 'Offline LAN exam software, retail billing consoles, and railway portals.'
  }
];

const SKILL_CATEGORIES = [
  {
    id: 'core',
    label: 'Core',
    icon: <FaCode />,
    subtitle: 'Primary languages across web, enterprise cloud, and vision pipelines',
    skills: ['JavaScript (ES6+)', 'Apex', 'Java', 'Python', 'HTML5 / CSS3']
  },
  {
    id: 'frontend',
    label: 'Frontend',
    icon: <FaLayerGroup />,
    subtitle: 'Reactive interfaces, desktop wrappers, and motion systems',
    skills: ['React 19', 'Lightning Web Components (LWC)', 'TanStack Query', 'Electron', 'Bootstrap 5', 'Framer Motion']
  },
  {
    id: 'backend',
    label: 'Backend & DB',
    icon: <FaServer />,
    subtitle: 'APIs, schema validation, authentication, and transactional persistence',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT Auth', 'Two-Factor Auth (TOTP)', 'Zod', 'MongoDB Atlas', 'Mongoose']
  },
  {
    id: 'cloud',
    label: 'Cloud & SaaS',
    icon: <FaDatabase />,
    subtitle: 'Multi-tenant architecture, Salesforce platform, and cloud storage',
    skills: ['Multi-Tenant SaaS', 'Metadata-Driven Systems', 'Service Cloud', 'Salesforce CRM', 'Cloudflare R2', 'Vercel']
  },
  {
    id: 'ai',
    label: 'AI & Ops',
    icon: <FaTools />,
    subtitle: 'Applied computer vision, LLM tooling, monitoring, and version control',
    skills: ['OpenAI GPT-4o', 'LangChain', 'YOLOv8', 'Sentry', 'Git / GitHub']
  }
];

// Grounded mapping strictly matching Projects.js verified tech stacks & credentials
const SKILL_PROOF_MAP = {
  'JavaScript (ES6+)': {
    note: 'Primary application language across web SaaS, business consoles, and portals',
    projects: [
      { id: 'SSS', name: 'SSS' },
      { id: 'CBT', name: 'CBT' },
      { id: 'ABC', name: 'ABC' },
      { id: 'GLANCE', name: 'Glance' },
      { id: 'Techno', name: 'Techno' },
      { id: 'CCC-SECR-BSP', name: 'CCC' },
      { id: 'RRR-SECR', name: 'RRR' }
    ]
  },
  Apex: {
    note: 'Certified Salesforce Platform Developer (Oct 2026) — custom server logic & triggers',
    projects: []
  },
  Java: {
    note: 'Core OOP & algorithmic foundation (VIT B.Tech CSE)',
    projects: []
  },
  Python: {
    note: 'Computer vision pipeline and AI hackathon backend tooling',
    projects: [{ id: 'Helmet', name: 'Helmet Detection' }]
  },
  'HTML5 / CSS3': {
    note: 'Responsive layouts, custom dark/light themes, and design systems',
    projects: [
      { id: 'SSS', name: 'SSS' },
      { id: 'GLANCE', name: 'Glance' },
      { id: 'Techno', name: 'Techno' },
      { id: 'CCC-SECR-BSP', name: 'CCC' },
      { id: 'RRR-SECR', name: 'RRR' }
    ]
  },
  'React 19': {
    note: 'Modern concurrent UI + Router architecture in flagship SaaS and desktop apps',
    projects: [
      { id: 'SSS', name: 'SSS' },
      { id: 'CBT', name: 'CBT' },
      { id: 'ABC', name: 'ABC' }
    ]
  },
  'Lightning Web Components (LWC)': {
    note: 'Enterprise Salesforce custom UI components (Certified Platform Developer)',
    projects: []
  },
  'TanStack Query': {
    note: 'Server-state caching, invalidation, and optimistic data syncing',
    projects: [
      { id: 'SSS', name: 'SSS' },
      { id: 'ABC', name: 'ABC' }
    ]
  },
  Electron: {
    note: 'Offline-first desktop exam runner packaged for Windows & macOS',
    projects: [{ id: 'CBT', name: 'CBT' }]
  },
  'Bootstrap 5': {
    note: 'Structured multi-theme enterprise & institutional UI layouts',
    projects: [
      { id: 'SSS', name: 'SSS' },
      { id: 'ABC', name: 'ABC' },
      { id: 'Techno', name: 'Techno' }
    ]
  },
  'Framer Motion': {
    note: 'Layout transitions, interactive drawers, and scroll-linked timelines',
    projects: [
      { id: 'GLANCE', name: 'Glance' },
      { id: 'Techno', name: 'Techno' }
    ]
  },
  'Node.js': {
    note: 'Backend runtimes across serverless cloud platforms and local LAN servers',
    projects: [
      { id: 'SSS', name: 'SSS' },
      { id: 'CBT', name: 'CBT' },
      { id: 'ABC', name: 'ABC' },
      { id: 'CCC-SECR-BSP', name: 'CCC' },
      { id: 'GLANCE', name: 'Glance' },
      { id: 'Techno', name: 'Techno' },
      { id: 'RRR-SECR', name: 'RRR' }
    ]
  },
  'Express.js': {
    note: 'REST API routing across Express 4 & Express 5 backends',
    projects: [
      { id: 'SSS', name: 'SSS' },
      { id: 'CBT', name: 'CBT' },
      { id: 'ABC', name: 'ABC' },
      { id: 'CCC-SECR-BSP', name: 'CCC' },
      { id: 'GLANCE', name: 'Glance' },
      { id: 'Techno', name: 'Techno' },
      { id: 'RRR-SECR', name: 'RRR' }
    ]
  },
  'REST APIs': {
    note: '250+ endpoints in SSS, ~46 endpoints in ABC, plus desktop LAN sync APIs',
    projects: [
      { id: 'SSS', name: 'SSS' },
      { id: 'CBT', name: 'CBT' },
      { id: 'ABC', name: 'ABC' },
      { id: 'CCC-SECR-BSP', name: 'CCC' },
      { id: 'GLANCE', name: 'Glance' }
    ]
  },
  'JWT Auth': {
    note: 'Stateless session and short-lived admin token authentication',
    projects: [
      { id: 'SSS', name: 'SSS' },
      { id: 'CBT', name: 'CBT' },
      { id: 'ABC', name: 'ABC' },
      { id: 'GLANCE', name: 'Glance' },
      { id: 'Techno', name: 'Techno' },
      { id: 'RRR-SECR', name: 'RRR' }
    ]
  },
  'Two-Factor Auth (TOTP)': {
    note: 'Authenticator TOTP setup and recovery backup codes',
    projects: [{ id: 'SSS', name: 'SSS' }]
  },
  Zod: {
    note: 'Strict request & ledger transaction schema validation',
    projects: [{ id: 'ABC', name: 'ABC' }]
  },
  'MongoDB Atlas': {
    note: 'Production cloud persistence and multi-collection data modeling',
    projects: [
      { id: 'SSS', name: 'SSS' },
      { id: 'CBT', name: 'CBT' },
      { id: 'ABC', name: 'ABC' },
      { id: 'CCC-SECR-BSP', name: 'CCC' },
      { id: 'GLANCE', name: 'Glance' },
      { id: 'Techno', name: 'Techno' },
      { id: 'RRR-SECR', name: 'RRR' }
    ]
  },
  Mongoose: {
    note: 'ODM schemas and transactional operations in Mongoose 8',
    projects: [
      { id: 'SSS', name: 'SSS' },
      { id: 'ABC', name: 'ABC' },
      { id: 'GLANCE', name: 'Glance' },
      { id: 'Techno', name: 'Techno' }
    ]
  },
  'Multi-Tenant SaaS': {
    note: 'Isolated per-institution workspaces and role permissions',
    projects: [{ id: 'SSS', name: 'SSS' }]
  },
  'Metadata-Driven Systems': {
    note: 'Configurable registries and dynamic form/document layouts',
    projects: [{ id: 'SSS', name: 'SSS' }]
  },
  'Service Cloud': {
    note: 'Certified Salesforce Platform Administrator (Jul 2026) — case & service automation',
    projects: []
  },
  'Salesforce CRM': {
    note: '3x Salesforce Certified across Developer, Administrator, and Agentforce Specialist',
    projects: []
  },
  'Cloudflare R2': {
    note: 'Scalable object storage migration for school media & documents',
    projects: [{ id: 'SSS', name: 'SSS' }]
  },
  Vercel: {
    note: 'Zero-config frontend and serverless backend deployments',
    projects: [
      { id: 'SSS', name: 'SSS' },
      { id: 'ABC', name: 'ABC' },
      { id: 'CCC-SECR-BSP', name: 'CCC' },
      { id: 'GLANCE', name: 'Glance' },
      { id: 'Techno', name: 'Techno' },
      { id: 'RRR-SECR', name: 'RRR' }
    ]
  },
  'OpenAI GPT-4o': {
    note: '1st Place Winner (Nagpur Hackathon) — Smart Data Pipeline Debugger',
    projects: []
  },
  LangChain: {
    note: '1st Place Winner (Nagpur Hackathon) — Agentic pipeline reasoning',
    projects: []
  },
  YOLOv8: {
    note: 'Real-time helmet & license-plate detection pipeline (Indian Patent App 202541127889)',
    projects: [{ id: 'Helmet', name: 'Helmet Detection' }]
  },
  Sentry: {
    note: 'Production error tracking & performance monitoring',
    projects: [{ id: 'SSS', name: 'SSS' }]
  },
  'Git / GitHub': {
    note: 'Source control & release workflows across all engineering projects',
    projects: []
  }
};

export default function About() {
  const navigate = useNavigate();
  const [activeSkillTab, setActiveSkillTab] = useState('core');
  const [selectedCertId, setSelectedCertId] = useState(null);
  const [selectedSkill, setSelectedSkill] = useState('JavaScript (ES6+)');
  const [showMoreBio, setShowMoreBio] = useState(false);

  const skillsSectionRef = useRef(null);
  const careerTimelineRef = useRef(null);

  const { scrollYProgress: careerProgress } = useScroll({
    target: careerTimelineRef,
    offset: ['start 84%', 'end 70%']
  });
  const careerRailScale = useSpring(careerProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.05 }
    }
  };

  const itemVariants = {
    hidden: { y: 16, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const currentSkillGroup =
    SKILL_CATEGORIES.find((cat) => cat.id === activeSkillTab) || SKILL_CATEGORIES[0];

  const activeCert = CERTIFICATIONS.find((c) => c.id === selectedCertId) || null;
  const activeSkillProof = SKILL_PROOF_MAP[selectedSkill] || null;

  const handleCertSelect = (cert) => {
    setSelectedCertId(cert.id);
    setActiveSkillTab(cert.targetTab);
    if (cert.highlightSkills?.length) {
      setSelectedSkill(cert.highlightSkills[0]);
    }
    if (skillsSectionRef.current) {
      skillsSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleSkillTabChange = (cat) => {
    setActiveSkillTab(cat.id);
    setSelectedCertId(null);
    if (cat.skills?.length) {
      setSelectedSkill(cat.skills[0]);
    }
  };

  const handleJumpToProject = (proj) => {
    trackProjectOpen(proj.id, proj.name);
    navigate(`/project/${proj.id}`);
  };

  return (
    <>
      <Helmet>
        <title>About Vinay Vamshee | Full-Stack SaaS Engineer &amp; Salesforce Developer</title>
        <meta
          name="description"
          content="Learn about Vinay Vamshee's engineering background across multi-tenant SaaS platforms, desktop exam software, and certified Salesforce development (Platform Developer, Platform Administrator, Agentforce Specialist)."
        />
        <meta property="og:title" content="About Vinay Vamshee | Full-Stack SaaS Engineer & Salesforce Developer" />
        <meta
          property="og:description"
          content="Background in full-stack SaaS architecture, security engineering, and certified Salesforce development."
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://vinayvamsheeresume.vercel.app/About" />
      </Helmet>
      <div className="page-section about-page-section">
        <div className="reading-progress-bar" aria-hidden="true" />
        <div className="noise-overlay" />
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h2 className="section-title" variants={itemVariants}>
            Who I Am &amp; What I Architect
          </motion.h2>
          <motion.p className="section-subtitle about-subtitle-compact" variants={itemVariants}>
            Full-Stack SaaS Engineer, Certified Salesforce Developer, and Solutions Architect building reliable web, desktop, and cloud platforms.
          </motion.p>

          {/* Interactive Top Certifications Spotlight (Click syncs Skills Showcase) */}
          <motion.div className="certs-spotlight-section" variants={itemVariants}>
            <div className="certs-spotlight-header">
              <span className="certs-spotlight-label">
                <FaCertificate aria-hidden="true" /> Salesforce Certifications (3) — Tap to filter matching stack
              </span>
              <span className="certs-swipe-hint">Swipe →</span>
            </div>
            <div className="certs-spotlight-grid">
              {CERTIFICATIONS.map((cert) => {
                const isSelected = selectedCertId === cert.id;
                return (
                  <motion.button
                    key={cert.id}
                    type="button"
                    className={isSelected ? 'cert-spotlight-card is-synced' : 'cert-spotlight-card'}
                    onClick={() => handleCertSelect(cert)}
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="cert-spotlight-top">
                      <span className="cert-dot" aria-hidden="true" />
                      <span className="cert-date">{cert.date}</span>
                    </div>
                    <div className="cert-title">{cert.title}</div>
                    <div className="cert-focus">{cert.focus}</div>
                    <span className="cert-sync-cue" aria-hidden="true">
                      {isSelected ? 'Synced in Stack ↓' : 'View matching skills ↘'}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>

          <div className="about-grid">
            {/* Concise Bio & Focus Column */}
            <motion.div className="about-bio" variants={itemVariants}>
              <h3 className="timeline-title">Engineering Focus</h3>
              <p className="about-bio-lead">
                I build full-stack web and desktop software with <strong>React, Node.js, Express, MongoDB, and Electron</strong>, alongside enterprise cloud applications using <strong>Salesforce Apex, LWC, Service Cloud, and Agentforce</strong>.
              </p>

              <div className="focus-pillars-list">
                {FOCUS_PILLARS.map((pillar) => (
                  <div className="focus-pillar-card" key={pillar.label}>
                    <div className="focus-pillar-title">{pillar.label}</div>
                    <div className="focus-pillar-desc">{pillar.summary}</div>
                  </div>
                ))}
              </div>

              <div className={showMoreBio ? 'about-bio-extra is-expanded' : 'about-bio-extra'}>
                <p>
                  My flagship platform, <strong>School Scholastic System (SSS)</strong>, pairs multi-tenant school workspaces and metadata-driven form configuration with a visual Document Engine, two-factor authentication (TOTP), Cloudflare R2 media storage, encrypted off-site backups, and Sentry monitoring.
                </p>
                <p>
                  Outside SSS, I match architecture to each domain—delivering <strong>CBT</strong> as an offline-first Electron exam desktop suite over LAN, <strong>ABC</strong> as a fixed-schema transactional jewellery and cash/gold ledger console, and operational portals like <strong>CCC</strong> and <strong>RRR</strong> for railway divisions.
                </p>
              </div>

              <button
                type="button"
                className="about-bio-more-btn"
                aria-expanded={showMoreBio}
                onClick={() => setShowMoreBio((prev) => !prev)}
              >
                <span>{showMoreBio ? 'Show less' : 'Read full engineering note'}</span>
                <FaChevronDown className={showMoreBio ? 'rotated' : ''} aria-hidden="true" />
              </button>
            </motion.div>

            {/* Scroll-Drawn Career & Achievements Timeline */}
            <motion.div className="about-timeline" variants={itemVariants}>
              <h3 className="timeline-title">Career &amp; Achievements</h3>
              <div className="timeline-wrapper timeline-scroll-wrapper" ref={careerTimelineRef}>
                <div className="career-rail-bg" aria-hidden="true" />
                <motion.div
                  className="career-rail-fill"
                  style={{ scaleY: careerRailScale }}
                  aria-hidden="true"
                />

                <motion.div
                  className="timeline-item is-current"
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45 }}
                >
                  <div className="timeline-dot" />
                  <div className="timeline-date">Aug 2025 - Present</div>
                  <div className="timeline-card">
                    <div className="timeline-card-header">
                      <div className="timeline-inst">Salesforce Developer</div>
                      <span className="timeline-live-badge">Active Role</span>
                    </div>
                    <div className="timeline-degree">Apex, LWC, Service Cloud &amp; Agentforce</div>
                    <div className="cert-badges-list">
                      <span className="timeline-grade">Platform Developer • Oct 2026</span>
                      <span className="timeline-grade">Platform Admin • Jul 2026</span>
                      <span className="timeline-grade">Agentforce • Dec 2025</span>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  className="timeline-item"
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: 0.05 }}
                >
                  <div className="timeline-dot" />
                  <div className="timeline-date">Mar 2026</div>
                  <div className="timeline-card">
                    <div className="timeline-inst">Enterprise AI Hackathon Winner</div>
                    <div className="timeline-degree">1st Place Winner, Nagpur</div>
                    <span className="timeline-grade">Smart Data Pipeline Debugger (GPT-4o, LangChain, Streamlit)</span>
                  </div>
                </motion.div>

                <motion.div
                  className="timeline-item"
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: 0.1 }}
                >
                  <div className="timeline-dot" />
                  <div className="timeline-date">Jan 2026</div>
                  <div className="timeline-card">
                    <div className="timeline-inst">Patent Application Co-Inventor</div>
                    <div className="timeline-degree">Indian Patent Application 202541127889</div>
                    <span className="timeline-grade">YOLO &amp; OCR Traffic Surveillance • Filed Dec 2025, Published Jan 2026</span>
                  </div>
                </motion.div>

                <motion.div
                  className="timeline-item"
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: 0.15 }}
                >
                  <div className="timeline-dot" />
                  <div className="timeline-date">2021 - 2025</div>
                  <div className="timeline-card">
                    <div className="timeline-inst">Vellore Institute of Technology (VIT)</div>
                    <div className="timeline-degree">B.Tech in Computer Science and Engineering</div>
                    <span className="timeline-grade">Graduated 2025</span>
                  </div>
                </motion.div>

              </div>
            </motion.div>
          </div>

          {/* Clean Tabbed Skills Showcase + Skill-to-Project Explorer */}
          <motion.div className="skills-container" ref={skillsSectionRef} variants={itemVariants}>
            <div className="skills-header-row">
              <h3 className="timeline-title" style={{ marginBottom: 0 }}>Tech Stack &amp; Skills</h3>
              <span className="skills-header-hint">Tap a skill pill to inspect shipped platforms</span>
            </div>

            <div className="skills-tabs-bar" role="tablist" aria-label="Skill categories">
              {SKILL_CATEGORIES.map((category) => {
                const isActive = category.id === activeSkillTab;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={isActive ? 'skill-tab-btn active' : 'skill-tab-btn'}
                    onClick={() => handleSkillTabChange(category)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeSkillTabPill"
                        className="skill-tab-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                    <span className="skill-tab-content">
                      <span aria-hidden="true">{category.icon}</span>
                      <span>{category.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="skills-showcase-panel">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSkillGroup.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="skills-panel-meta">
                    <span className="skills-panel-title">
                      {currentSkillGroup.icon}
                      {currentSkillGroup.label}
                    </span>
                    <span className="skills-panel-sub">{currentSkillGroup.subtitle}</span>
                  </div>

                  <div className="skills-list">
                    {currentSkillGroup.skills.map((skill, idx) => {
                      const isCertMatched = Boolean(
                        activeCert?.highlightSkills?.includes(skill)
                      );
                      const isSelected = selectedSkill === skill;
                      const tagClass = [
                        'skill-tag',
                        'is-interactive',
                        isSelected ? 'is-active' : '',
                        isCertMatched ? 'is-cert-matched' : ''
                      ]
                        .filter(Boolean)
                        .join(' ');

                      return (
                        <motion.button
                          type="button"
                          className={tagClass}
                          key={skill}
                          onClick={() => setSelectedSkill(skill)}
                          initial={{ opacity: 0, scale: 0.94 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.2, delay: idx * 0.03 }}
                          whileTap={{ scale: 0.96 }}
                        >
                          {skill}
                        </motion.button>
                      );
                    })}
                  </div>

                  {/* Live Skill Proof & Direct Project Links */}
                  <AnimatePresence mode="wait">
                    {activeSkillProof && (
                      <motion.div
                        key={selectedSkill}
                        className="skill-proof-drawer"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <div className="skill-proof-left">
                          <span className="skill-proof-kicker">{selectedSkill}</span>
                          <span className="skill-proof-note">{activeSkillProof.note}</span>
                        </div>
                        {activeSkillProof.projects.length > 0 && (
                          <div className="skill-proof-projects">
                            <span className="skill-proof-used">Used in:</span>
                            {activeSkillProof.projects.map((proj) => (
                              <button
                                key={proj.id}
                                type="button"
                                className="skill-project-jump"
                                onClick={() => handleJumpToProject(proj)}
                              >
                                {proj.name} →
                              </button>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </>
  );
}
