import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCode, FaServer, FaDatabase, FaTools, FaCertificate, FaChevronDown, FaLayerGroup } from 'react-icons/fa';
import { Helmet } from 'react-helmet-async';

const CERTIFICATIONS = [
  {
    title: 'Salesforce Certified Platform Developer',
    date: 'Oct 2026',
    focus: 'Apex, LWC & Custom Cloud Logic'
  },
  {
    title: 'Salesforce Certified Platform Administrator',
    date: 'Jul 2026',
    focus: 'Org Security, Automation & Service Cloud'
  },
  {
    title: 'Salesforce Certified Agentforce Specialist',
    date: 'Dec 2025',
    focus: 'AI Agents, Prompt Flows & Data Grounding'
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

export default function About() {
  const [activeSkillTab, setActiveSkillTab] = useState('core');
  const [showMoreBio, setShowMoreBio] = useState(false);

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

          {/* Top Certifications Spotlight (Visible Immediately on Desktop & Mobile Swipe) */}
          <motion.div className="certs-spotlight-section" variants={itemVariants}>
            <div className="certs-spotlight-header">
              <span className="certs-spotlight-label">
                <FaCertificate aria-hidden="true" /> Salesforce Certifications (3)
              </span>
              <span className="certs-swipe-hint">Swipe →</span>
            </div>
            <div className="certs-spotlight-grid">
              {CERTIFICATIONS.map((cert) => (
                <motion.div
                  key={cert.title}
                  className="cert-spotlight-card"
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
                </motion.div>
              ))}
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

            {/* Career & Achievements Timeline */}
            <motion.div className="about-timeline" variants={itemVariants}>
              <h3 className="timeline-title">Career &amp; Achievements</h3>
              <div className="timeline-wrapper">

                <motion.div
                  className="timeline-item"
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45 }}
                >
                  <div className="timeline-dot" />
                  <div className="timeline-date">Aug 2025 - Present</div>
                  <div className="timeline-card">
                    <div className="timeline-inst">Salesforce Developer</div>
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

          {/* Clean Tabbed Skills Showcase */}
          <motion.div className="skills-container" variants={itemVariants}>
            <div className="skills-header-row">
              <h3 className="timeline-title" style={{ marginBottom: 0 }}>Tech Stack &amp; Skills</h3>
              <span className="skills-header-hint">Tap a category to explore</span>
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
                    onClick={() => setActiveSkillTab(category.id)}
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
                    {currentSkillGroup.skills.map((skill, idx) => (
                      <motion.span
                        className="skill-tag"
                        key={skill}
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.2, delay: idx * 0.03 }}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </>
  );
}
