import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { trackProjectOpen } from '../analytics';
import { projectsData } from './Projects';

function inferMilestonePhase(activity, index, total) {
  const lower = (activity || '').toLowerCase();
  if (lower.includes('published') && lower.includes('patent')) return 'Patent Published';
  if (lower.includes('filed') && lower.includes('patent')) return 'Patent Filed';
  if (lower.includes('upgrade v2') || lower.includes('rebuild') || lower.includes('rebuilt')) return 'V2 / Rebuild';
  if (lower.includes('security') || lower.includes('2fa') || lower.includes('encryption')) return 'Security & Cloud';
  if (lower.includes('deployed') || lower.includes('vercel') || lower.includes('production') || lower.includes('live')) {
    return index === total - 1 ? 'Current Live' : 'Deployment';
  }
  if (index === 0) return 'Foundation';
  if (index === total - 1) return 'Latest Release';
  return `Phase ${String(index + 1).padStart(2, '0')}`;
}

function ProjectTimeline({ timeline, itemVariants }) {
  const trackRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 85%', 'end 68%']
  });
  const spineScaleY = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001
  });

  const firstDate = formatTimelineStart(timeline[0]?.date);
  const lastDate = formatTimelineStart(timeline[timeline.length - 1]?.date);

  return (
    <motion.div variants={itemVariants} className="project-timeline-section">
      <div className="project-timeline-header">
        <h4 className="project-timeline-heading">Build Timeline</h4>
        <div className="project-timeline-summary" aria-label={`Spanning ${firstDate} to ${lastDate}`}>
          <span>{firstDate}</span>
          <span className="timeline-summary-track" aria-hidden="true">
            <span className="timeline-summary-dot" />
            <span className="timeline-summary-line" />
            <span className="timeline-summary-dot active" />
          </span>
          <span>{lastDate}</span>
          <span className="timeline-count-pill">
            {timeline.length} {timeline.length === 1 ? 'Release' : 'Releases'}
          </span>
        </div>
      </div>

      <div className="project-timeline-track" ref={trackRef}>
        <div className="project-timeline-rail-bg" aria-hidden="true" />
        <motion.div
          className="project-timeline-rail-fill"
          style={{ scaleY: spineScaleY }}
          aria-hidden="true"
        />

        <div className="project-timeline-items">
          {timeline.map((tItem, tIdx) => {
            const isLatest = tIdx === timeline.length - 1;
            const phase = inferMilestonePhase(tItem.activity, tIdx, timeline.length);

            return (
              <motion.div
                key={tIdx}
                className={isLatest ? 'project-timeline-item is-latest' : 'project-timeline-item'}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.38, delay: Math.min(tIdx * 0.04, 0.2), ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="project-timeline-node" aria-hidden="true">
                  <span className="project-timeline-node-core" />
                </div>

                <div className="project-timeline-card">
                  <div className="project-timeline-card-top">
                    <span className="project-timeline-date">{tItem.date}</span>
                    <span className="project-timeline-phase">{phase}</span>
                  </div>
                  <p className="project-timeline-activity">{tItem.activity}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

function formatTimelineStart(dateStr) {
  if (!dateStr) return 'Active';
  const parts = dateStr.trim().split(/\s+/);
  if (parts.length >= 3) {
    return `${parts[1]} ${parts[2]}`;
  }
  if (parts.length === 2) {
    return `${parts[0]} ${parts[1]}`;
  }
  return parts[0];
}

export default function ProjectInfo() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const headingRef = useRef(null);
  const touchStartX = useRef(null);
  const navigate = useNavigate();

  const { id } = useParams();
  const location = useLocation();
  const project = location.state?.project || projectsData.find((p) => p.id === id);

  useEffect(() => {
    if (headingRef.current) {
      headingRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo(0, 0);
    }
  }, [id]);

  const allImages = project ? [project.imageSrc, ...(project.moreImages || [])].filter(Boolean) : [];

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      } else if (e.key === 'ArrowLeft' && allImages.length > 1) {
        setCurrentImageIndex((prev) => (prev === 0 ? allImages.length - 1 : prev - 1));
      } else if (e.key === 'ArrowRight' && allImages.length > 1) {
        setCurrentImageIndex((prev) => (prev === allImages.length - 1 ? 0 : prev + 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, allImages.length]);

  if (!project) {
    return (
      <div className="page-section" style={{ textAlign: 'center', padding: '160px 0' }}>
        <h2 className="section-title">Project Not Found</h2>
        <p className="section-subtitle" style={{ margin: '0 auto 32px auto' }}>
          Please go back to the projects page to pick a valid project.
        </p>
        <button
          type="button"
          onClick={() => navigate('/Projects')}
          className="btn-primary"
          style={{ cursor: 'pointer', pointerEvents: 'auto' }}
        >
          Back to Projects
        </button>
      </div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.06, delayChildren: 0.04 }
    }
  };

  const itemVariants = {
    hidden: { y: 14, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const pageTitle = `${project.name} | Vinay Vamshee Portfolio`;
  const timelineStart = formatTimelineStart(project.fullDetails?.timeline?.[0]?.date);

  const handlePrev = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === 0 ? allImages.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === allImages.length - 1 ? 0 : prev + 1));
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches?.[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || allImages.length <= 1) return;
    const endX = e.changedTouches?.[0]?.clientX ?? null;
    if (endX === null) return;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 40) {
      if (delta > 0) {
        setCurrentImageIndex((prev) => (prev === 0 ? allImages.length - 1 : prev - 1));
      } else {
        setCurrentImageIndex((prev) => (prev === allImages.length - 1 ? 0 : prev + 1));
      }
    }
  };

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={project.brief || project.description} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={project.brief || project.description} />
        <meta property="og:image" content={project.imageSrc} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`https://vinayvamsheeresume.vercel.app/project/${project.id}`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={project.brief || project.description} />
        <meta name="twitter:image" content={project.imageSrc} />
        <link rel="canonical" href={`https://vinayvamsheeresume.vercel.app/project/${project.id}`} />

        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: 'https://vinayvamsheeresume.vercel.app'
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Projects',
                item: 'https://vinayvamsheeresume.vercel.app/Projects'
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: project.name,
                item: `https://vinayvamsheeresume.vercel.app/project/${project.id}`
              }
            ]
          })}
        </script>
      </Helmet>
      <div className="page-section detail-page-section">
        <div className="reading-progress-bar" aria-hidden="true" />
        <div className="noise-overlay" />
        <div ref={headingRef} className="detail-top-bar">
          <button
            type="button"
            onClick={() => navigate('/Projects')}
            className="btn-secondary detail-back-btn"
          >
            ← Back to Projects
          </button>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="detail-hero">
            <div className="detail-glow" />
            <motion.span className="project-label" variants={itemVariants}>{project.tag}</motion.span>
            <motion.h1 className="section-title detail-title" variants={itemVariants}>{project.name}</motion.h1>
            <motion.p className="section-subtitle detail-subtitle" variants={itemVariants}>
              {project.brief || project.description}
            </motion.p>

            {(project.liveUrl && project.liveUrl !== '#') || project.youtubeUrl ? (
              <motion.div className="hero-buttons detail-hero-cta" variants={itemVariants}>
                {project.liveUrl && project.liveUrl !== '#' && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                    Visit Live Site
                    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                      <path d="M3 2C2.44772 2 2 2.44772 2 3V12C2 12.5523 2.44772 13 3 13H12C12.5523 13 13 12.5523 13 12V8.5C13 8.22386 12.7761 8 12.5 8C12.2239 8 12 8.22386 12 8.5V12H3V3H6.5C6.77614 3 7 2.77614 7 2.5C7 2.22386 6.77614 2 6.5 2H3ZM12.8536 2.14645C12.9005 2.19339 12.9377 2.24793 12.963 2.30806C12.9883 2.36819 13 2.43302 13 2.5V6C13 6.27614 12.7761 6.5 12.5 6.5C12.2239 6.5 12 6.27614 12 6V3.70711L7.85355 7.85355C7.65829 8.04882 7.34171 8.04882 7.14645 7.85355C6.95118 7.65829 6.95118 7.34171 7.14645 7.14645L11.2929 3H9C8.72386 3 8.5 2.77614 8.5 2.5C8.5 2.22386 8.72386 2 9 2H12.5C12.567 2 12.6318 2.01168 12.6919 2.03702C12.7521 2.06235 12.8066 2.09952 12.8536 2.14645Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"></path>
                    </svg>
                  </a>
                )}
                {project.youtubeUrl && (
                  <a href={project.youtubeUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                    YouTube Channel
                    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                      <path d="M6.4 5.2L11.2 8L6.4 10.8V5.2Z" fill="currentColor" />
                      <rect x="1.5" y="3" width="13" height="10" rx="2.5" stroke="currentColor" strokeWidth="1.4" />
                    </svg>
                  </a>
                )}
              </motion.div>
            ) : null}
          </div>

          {/* Interactive Gallery */}
          <motion.div className="gallery-section detail-gallery-section" variants={itemVariants}>
            <h3 className="timeline-title detail-gallery-title">Snapshots</h3>
            {allImages.length > 1 && <p className="gallery-swipe-hint">Swipe snapshots →</p>}
            <div className="gallery-grid">
              {allImages.map((img, index) => (
                <motion.div
                  className="gallery-card"
                  key={index}
                  whileHover={{ y: -4, scale: 1.01 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => {
                    setIsOpen(true);
                    setCurrentImageIndex(index);
                  }}
                  style={{ cursor: 'pointer' }}
                >
                  <img src={img} alt={`${project.name} view ${index + 1}`} className="gallery-img" />
                  <span className="gallery-index-pill" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Compact Project Meta */}
          <motion.div className="detail-meta-grid" variants={itemVariants}>
            <div className="meta-item">
              <span className="meta-item-label">Deployment</span>
              <div className="meta-item-val">{project.fullDetails?.techStack?.deployment?.frontend || 'Vercel'}</div>
            </div>
            <div className="meta-item">
              <span className="meta-item-label">Auth</span>
              <div className="meta-item-val">{project.fullDetails?.techStack?.auth || 'JWT Token'}</div>
            </div>
            <div className="meta-item">
              <span className="meta-item-label">Core Stack</span>
              <div className="meta-item-val">{project.fullDetails?.techStack?.frontend?.split(',')[0]} + {project.fullDetails?.techStack?.database}</div>
            </div>
            <div className="meta-item">
              <span className="meta-item-label">Started</span>
              <div className="meta-item-val">{timelineStart}</div>
            </div>
          </motion.div>

          {/* Streamlined Overview & Features */}
          <div className="detail-grid">
            <div className="detail-main">
              {project.fullDetails?.intro && (
                <motion.div variants={itemVariants}>
                  <h3 className="detail-section-title">Overview</h3>
                  <p className="detail-text">{project.fullDetails.intro}</p>
                </motion.div>
              )}

              {/* Key Capabilities */}
              <motion.div variants={itemVariants} className="detail-info-grid">
                <div>
                  <h4 style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)', marginBottom: '14px' }}>User Capabilities</h4>
                  <ul className="under-hood-list">
                    {project.fullDetails?.features?.userFeatures?.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)', marginBottom: '14px' }}>Admin &amp; Controls</h4>
                  <ul className="under-hood-list">
                    {project.fullDetails?.features?.adminFeatures?.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>

              {/* High-Level Tech Overview */}
              {project.underTheHood && (
                <motion.div variants={itemVariants} className="detail-layer-card">
                  <span className="detail-layer-label">Tech Overview</span>
                  <div className="under-hood-stack">{project.underTheHood.stackLine}</div>
                  <ul className="under-hood-list">
                    {project.underTheHood.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {/* Development Milestones */}
              {project.fullDetails?.timeline && project.fullDetails.timeline.length > 0 && (
                <ProjectTimeline timeline={project.fullDetails.timeline} itemVariants={itemVariants} />
              )}
            </div>

            {/* Right Stack Summary */}
            <motion.div className="detail-sidebar" variants={itemVariants}>
              <div className="detail-spec-card">
                <h4 style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)', marginBottom: '20px' }}>Tech Used</h4>
                <div className="tech-spec-list">
                  <div className="tech-spec-item">
                    <span className="tech-spec-label">Frontend</span>
                    <span className="tech-spec-val">{project.fullDetails?.techStack?.frontend}</span>
                  </div>
                  <div className="tech-spec-item">
                    <span className="tech-spec-label">Backend</span>
                    <span className="tech-spec-val">{project.fullDetails?.techStack?.backend}</span>
                  </div>
                  <div className="tech-spec-item">
                    <span className="tech-spec-label">Database</span>
                    <span className="tech-spec-val">{project.fullDetails?.techStack?.database}</span>
                  </div>
                  <div className="tech-spec-item">
                    <span className="tech-spec-label">Auth</span>
                    <span className="tech-spec-val">{project.fullDetails?.techStack?.auth || 'JWT Authentication'}</span>
                  </div>
                  <div className="tech-spec-item">
                    <span className="tech-spec-label">Hosting</span>
                    <span className="tech-spec-val">
                      {project.fullDetails?.techStack?.deployment?.frontend}
                      {project.fullDetails?.techStack?.deployment?.backend &&
                      project.fullDetails?.techStack?.deployment?.backend !== project.fullDetails?.techStack?.deployment?.frontend
                        ? ` / ${project.fullDetails.techStack.deployment.backend}`
                        : ''}
                    </span>
                  </div>
                </div>
              </div>

              {project.highlights && project.highlights.length > 0 && (
                <div className="detail-spec-card detail-highlights-card">
                  <h4 style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)', marginBottom: '16px' }}>Key Highlights</h4>
                  <ul className="under-hood-list">
                    {project.highlights.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          </div>

          {/* Next / Previous Platform Switcher */}
          {(() => {
            const curIdx = projectsData.findIndex((p) => p.id === project.id);
            if (curIdx === -1 || projectsData.length < 2) return null;
            const prevProj = projectsData[(curIdx - 1 + projectsData.length) % projectsData.length];
            const nextProj = projectsData[(curIdx + 1) % projectsData.length];

            return (
              <motion.nav
                className="detail-pager-nav"
                aria-label="Browse other platforms"
                variants={itemVariants}
              >
                <button
                  type="button"
                  className="detail-pager-card prev"
                  onClick={() => {
                    trackProjectOpen(prevProj.id, prevProj.name);
                    navigate(`/project/${prevProj.id}`, { state: { project: prevProj } });
                  }}
                >
                  <img src={prevProj.imageSrc} alt="" className="detail-pager-thumb" aria-hidden="true" />
                  <div className="detail-pager-meta">
                    <span className="detail-pager-dir">← Previous Platform</span>
                    <span className="detail-pager-name">{prevProj.name}</span>
                  </div>
                </button>

                <button
                  type="button"
                  className="detail-pager-card next"
                  onClick={() => {
                    trackProjectOpen(nextProj.id, nextProj.name);
                    navigate(`/project/${nextProj.id}`, { state: { project: nextProj } });
                  }}
                >
                  <div className="detail-pager-meta">
                    <span className="detail-pager-dir">Next Platform →</span>
                    <span className="detail-pager-name">{nextProj.name}</span>
                  </div>
                  <img src={nextProj.imageSrc} alt="" className="detail-pager-thumb" aria-hidden="true" />
                </button>
              </motion.nav>
            );
          })()}
        </motion.div>

        {/* Touch-friendly Lightbox Modal */}
        {isOpen && (
          <div
            className="lightbox-overlay"
            role="dialog"
            aria-modal="true"
            aria-label={`${project.name} snapshot viewer`}
            onClick={() => setIsOpen(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <button
              type="button"
              className="lightbox-close-btn"
              aria-label="Close viewer"
              onClick={() => setIsOpen(false)}
            >
              ✕
            </button>

            {allImages.length > 1 && (
              <button
                type="button"
                className="lightbox-nav-btn prev"
                aria-label="Previous image"
                onClick={handlePrev}
              >
                ‹
              </button>
            )}

            <img
              src={allImages[currentImageIndex]}
              alt={`${project.name} snapshot ${currentImageIndex + 1}`}
              className="lightbox-img"
              onClick={(e) => e.stopPropagation()}
            />

            {allImages.length > 1 && (
              <button
                type="button"
                className="lightbox-nav-btn next"
                aria-label="Next image"
                onClick={handleNext}
              >
                ›
              </button>
            )}

            <div className="lightbox-counter">
              {currentImageIndex + 1} / {allImages.length}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
