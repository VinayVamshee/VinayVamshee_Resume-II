import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { trackProjectOpen } from '../analytics';

// Import images
import SSSMain from './Images/SSS.png';
import SSSClasses from './Images/SSS-Classes.png';
import SSSDev from './Images/SSS-Dev.png';
import SSSLogin from './Images/SSS-Login.png';
import SSSQP from './Images/SSS-QP.png';
import SSSQPPPreview from './Images/SSS-QPPPreview.png';
import SSSSettings from './Images/SSS-Settings.png';
import SSSStudent from './Images/SSS-Student.png';
import SSSStudentInformation from './Images/SSS-StudentInformation.png';

import CBTMain from './Images/CBT.svg';

import ABCMain from './Images/ABC.png';
import ABCHome from './Images/ABC-Home.png';
import ABCInventory from './Images/ABC-Inventory.png';
import ABCSettings from './Images/ABC-Settings.png';
import ABCSold from './Images/ABC-Sold.png';

import CCCMain from './Images/CCC.png';
import CCCAdmin from './Images/CCC-Admin.png';
import CCCAlbum from './Images/CCC-Album.png';
import CCCBooks from './Images/CCC-Books.png';
import CCCQuiz from './Images/CCC-Quiz.png';
import CCCStaff from './Images/CCC-Staff.png';
import CCCVideos from './Images/CCC-Videos.png';

import GlanceMain from './Images/Glance.png';
import GlanceSettings from './Images/Glance-Settings.png';
import GlanceSettingsII from './Images/Glance-SettingsII.png';

import TechnoMain from './Images/Techno.svg';
import HelmetMain from './Images/Helmet.png';
import RRRMain from './Images/RRR-Page.png';

export const projectsData = [
  {
    id: 'SSS',
    imageSrc: SSSMain,
    liveUrl: 'https://schoolscholasticsystem.vercel.app/',
    youtubeUrl: 'https://www.youtube.com/@SSS-SchoolScholasticSystem',
    name: 'School Scholastic System (SSS)',
    tag: 'Multi-Tenant, Metadata-Driven School SaaS',
    colorGlow: 'rgba(161, 0, 255, 0.08)',
    brief:
      'A multi-tenant school management SaaS giving each school an isolated workspace for admissions, attendance, question papers, results, fees, and custom certificates.',
    description:
      'Multi-tenant, metadata-driven school SaaS with isolated institution workspaces, configurable forms, document generation, two-factor authentication, and cloud storage.',
    highlights: [
      'Multi-Tenant SaaS',
      'Metadata-Driven Forms',
      '160K+ Lines • 250+ APIs'
    ],
    underTheHood: {
      stackLine:
        'React 19 • TanStack Query 5 • Bootstrap 5 • Node.js • Express 4 • MongoDB Atlas • Cloudflare R2 • Sentry',
      bullets: [
        'Multi-tenant isolation giving each institution its own workspace, role permissions, and custom theme',
        'Metadata-driven configurable forms paired with a visual Document Engine for report cards, ID cards, and certificates',
        'Two-factor authentication (TOTP), activity logging, encrypted off-site backups, Cloudflare R2 media, and Sentry monitoring'
      ]
    },
    moreImages: [
      SSSLogin,
      SSSStudent,
      SSSStudentInformation,
      SSSClasses,
      SSSQP,
      SSSQPPPreview,
      SSSSettings,
      SSSDev
    ],
    fullDetails: {
      intro:
        'School Scholastic System (SSS) is a multi-tenant SaaS platform spanning 160K+ lines of code and 250+ API endpoints. It brings admissions, student profiles, question paper authoring, tabulation sheets, fee tracking, and document templates into a single configurable web app.',
      features: {
        userFeatures: [
          'Student enrollment and profiles with configurable fields and media uploads',
          'Question bank and Question Paper Builder with maths formula formatting',
          'Results entry, Tabulation Sheets, and downloadable fee receipts',
          'Multi-theme interface with customizable school branding'
        ],
        adminFeatures: [
          'Isolated school workspaces with academic session promotion and rollover',
          'Document template designer for report cards, ID cards, and certificates',
          'Year-wise fee structures, concession tracking, and Excel exports',
          'Role-based permissions, two-factor sign-in (TOTP), and audit trails'
        ]
      },
      techStack: {
        frontend: 'React 19, TanStack Query 5, Bootstrap 5, Custom Themes',
        backend: 'Node.js, Express 4, Cloudflare R2, Sentry',
        database: 'MongoDB Atlas (Mongoose 8)',
        auth: 'JWT + Two-Factor Auth (TOTP)',
        deployment: {
          frontend: 'Vercel',
          backend: 'Vercel Serverless'
        }
      },
      timeline: [
        {
          date: '16 Feb 2025',
          activity: 'Initial build with core Student Information System (SIS), auth, and foundational database setup'
        },
        {
          date: 'Jul 2025',
          activity: 'Added Question Bank, Question Paper Generator, and ID card workflows'
        },
        {
          date: 'Nov 2025',
          activity: 'Started V2 metadata-driven architecture and configurable form template design'
        },
        {
          date: 'Jul 2026',
          activity: 'Major Upgrade V2: layered server structure, configurable registries, and Question Paper V2'
        },
        {
          date: 'Aug - Sep 2026',
          activity: 'Added workspace navigation, caching, role permissions, visual Document Designer, and sports tracking'
        },
        {
          date: 'Oct 2026',
          activity: 'Privacy & security release: field encryption, audit logs, plan gating, and maths formula editor'
        },
        {
          date: 'Nov 2026',
          activity: 'Migrated media to Cloudflare R2, added Sentry monitoring, TOTP 2FA, encrypted backups, Tabulation Sheet, and ID cards'
        }
      ]
    }
  },
  {
    id: 'CBT',
    imageSrc: CBTMain,
    liveUrl: '',
    name: 'CBT – Computer-Based Testing System',
    tag: 'Offline-First Desktop Exam Platform',
    colorGlow: 'rgba(0, 242, 254, 0.08)',
    brief:
      'An offline-first desktop exam platform for test centres without steady internet. Runs timed tests over local LAN with invigilator monitoring and instant scorecards.',
    description:
      'Offline-capable Electron desktop exam platform with an invigilator master app, student exam client, local database, cloud sync, and Windows/Mac installers.',
    highlights: [
      'Offline LAN Exam Engine',
      'Invigilator Live Monitor',
      'Windows & Mac Installers'
    ],
    underTheHood: {
      stackLine:
        'Electron • React 19 • React Router 7 • Node.js • Express • Local & Cloud MongoDB • Signed License Tokens',
      bullets: [
        'Desktop app packages a local database and server so candidate PCs run exams over the centre LAN without internet',
        'Live invigilator controls for station heartbeats, time adjustments, and candidate reassignment',
        'Student exam screen with synchronized countdown, question palette, virtual calculator, answer autosave, and instant PDF reports'
      ]
    },
    moreImages: [],
    fullDetails: {
      intro:
        'CBT is an offline-first computer-based testing system built as an Electron desktop application for exam centres. One master machine hosts sessions over the local network while students take timed exams with automatic answer saving, cloud sync afterward, and device-bound license checks.',
      features: {
        userFeatures: [
          'Synchronized countdown waiting room before exam launch',
          'Question palette, native or PDF exam view, and built-in virtual calculator',
          'Automatic local answer saving with anti-cheating focus safeguards'
        ],
        adminFeatures: [
          'Batch student setup, question bank management, and exam scheduling templates',
          'Live invigilator monitor for tracking PCs, extending time, and managing attempts',
          'Instant merit lists, percentile summaries, and printable PDF reports'
        ]
      },
      techStack: {
        frontend: 'React 19, React Router 7, Recharts, Electron',
        backend: 'Node.js, Express (Local Master Server)',
        database: 'Local MongoDB + Cloud Sync',
        auth: 'JWT + Signed License Tokens',
        deployment: {
          frontend: 'Windows / macOS Installers',
          backend: 'Local Exam-Centre LAN'
        }
      },
      timeline: [
        {
          date: 'Sep 2026',
          activity: 'Built core offline exam server, session scheduling, student test screen, and live invigilator monitor'
        },
        {
          date: 'Oct 2026',
          activity: 'Packaged automated Windows and macOS installers with local DB, cloud sync, and device-bound licensing'
        }
      ]
    }
  },
  {
    id: 'ABC',
    imageSrc: ABCMain,
    liveUrl: '',
    name: 'ABC – Jewellery Business Console',
    tag: 'Jewellery Business Console • Private System',
    colorGlow: 'rgba(0, 242, 254, 0.08)',
    brief:
      'A private stock, billing, and ledger console built for a jewellery retail business—handling barcode labels, goldsmith orders, instalment PDF bills, and cash/gold balances.',
    description:
      'Purpose-built jewellery business console with piece-level stock tracking, barcode/QR labels, HUID search, karigar orders, instalment PDF billing, live bullion rates, and a cash-and-gold ledger.',
    highlights: [
      'Fixed-Schema Jewellery Console',
      'Cash & Gold Netting Ledger',
      'Barcode/QR & PDF Billing'
    ],
    underTheHood: {
      stackLine:
        'React 19 • React Router 7 • TanStack Query 5 • Bootstrap 5 • Recharts • jsPDF • Express 5 • Zod • MongoDB Atlas',
      bullets: [
        'Purpose-built fixed jewellery inventory model (purity, gross/net weight, stones, making charges, HUID) with KPI dashboard and live bullion rates',
        'Three-party netting ledger tracking provider, receiver, and on-behalf-of balances across both cash and gold grams',
        'Server-rendered barcode/QR labels, scanner support, transaction-safe writes, Zod validation, and full Excel import/export backups'
      ]
    },
    moreImages: [
      ABCHome,
      ABCInventory,
      ABCSold,
      ABCSettings
    ],
    fullDetails: {
      intro:
        'ABC is a private commercial console built specifically for jewellery operations. It replaces manual registers and spreadsheets with a domain-specific stock system, barcode/QR billing, custom goldsmith orders, live bullion tracking, and a transactional cash-and-gold ledger.',
      features: {
        userFeatures: [
          'Piece-level jewellery inventory tracking with purity, weights, stones, and HUID search',
          'Barcode/QR scanner support for quick billing and stock lookup',
          'Custom goldsmith (karigar) orders with gold-issued tracking and sale conversion',
          'Instalment payments (Cash, UPI, Card, Old-Gold Exchange) with downloadable PDF invoices'
        ],
        adminFeatures: [
          'Analytics dashboard with KPI cards, profit/cost charts, and live gold/silver ticker',
          'Contacts directory for Customers, Wholesalers, Workers, and Financiers',
          'Three-party cash and gold-gram ledger with settle and write-off controls',
          'Bulk Excel wholesaler import, exports, and full workbook backups'
        ]
      },
      techStack: {
        frontend: 'React 19, React Router 7, TanStack Query 5, Bootstrap 5, Recharts, jsPDF',
        backend: 'Node.js, Express 5, Zod, Barcode/QR Labels',
        database: 'MongoDB Atlas (Mongoose 8 Transactions)',
        auth: 'JWT Authentication',
        deployment: {
          frontend: 'Vercel',
          backend: 'Vercel Serverless'
        }
      },
      timeline: [
        {
          date: '09 Nov 2025',
          activity: 'Project kickoff with authentication, jewellery stock model, and order tracking'
        },
        {
          date: '22 Nov 2025',
          activity: 'Completed piece-level stock inventory, categories, images, and supplier tracking'
        },
        {
          date: '14 Dec 2025',
          activity: 'Implemented custom orders, instalment billing, PDF invoices, and profit summaries'
        },
        {
          date: 'Jan 2026',
          activity: 'Finalized the fixed, purpose-built jewellery schema, HUID search, and Zod input validation'
        },
        {
          date: '08 Feb 2026',
          activity: 'Added analytics dashboard, live bullion rates, search filters, and Excel exports'
        },
        {
          date: 'Mar - Apr 2026',
          activity: 'Built barcode/QR labels, scanner support, contacts CRM, and the three-party cash/gold ledger'
        },
        {
          date: 'Jul - Oct 2026',
          activity: 'Rebuilt on React 19, TanStack Query 5, Express 5, transaction-safe money writes, and Excel backups'
        }
      ]
    }
  },
  {
    id: 'CCC-SECR-BSP',
    imageSrc: CCCMain,
    liveUrl: 'https://ccc-secr-bsp.vercel.app/',
    name: 'CCC – Crew Communication Center',
    tag: 'Railway Operations & Knowledge Portal',
    colorGlow: 'rgba(161, 0, 255, 0.08)',
    brief:
      'A mobile-friendly operations portal built for South East Central Railway crew staff, centralizing staff directories, safety manuals, training videos, alerts, and timed quizzes.',
    description:
      'Railway crew operations portal hosted on Vercel with searchable staff directories, safety libraries, video modules, push broadcasts, and timed quizzes.',
    highlights: [
      'Railway Staff Portal',
      'Digital Library & Videos',
      'Timed Quizzes & Alerts'
    ],
    underTheHood: {
      stackLine: 'React • Node.js • Express • MongoDB Atlas • Firebase Cloud Messaging • Vercel',
      bullets: [
        'Role-separated JWT access for staff portal views and admin content management',
        'Local response caching and bookmarking for quick mobile directory lookups',
        'Timed MCQ assessments with auto-scoring alongside Firebase push notice alerts hosted on Vercel'
      ]
    },
    moreImages: [
      CCCStaff,
      CCCBooks,
      CCCVideos,
      CCCAlbum,
      CCCQuiz,
      CCCAdmin
    ],
    fullDetails: {
      intro:
        'CCC (Crew Communication Center) centralizes daily railway crew resources—replacing paper circulars and group chats with a searchable contact directory, safety manuals, training videos, event galleries, broadcast alerts, and timed assessments.',
      features: {
        userFeatures: [
          'Searchable staff contact directory and bookmarked references',
          'Digital library manuals and categorized safety training videos',
          'Timed 20-question technical quizzes with instant scoring'
        ],
        adminFeatures: [
          'Admin dashboard for managing contacts, manuals, galleries, and quiz banks',
          'Submission scoreboards and performance review',
          'Broadcast notice alerts via Firebase Cloud Messaging'
        ]
      },
      techStack: {
        frontend: 'React, CSS3',
        backend: 'Node.js, Express.js, Firebase Admin',
        database: 'MongoDB Atlas',
        auth: 'JWT Auth',
        deployment: {
          frontend: 'Vercel',
          backend: 'Vercel'
        }
      },
      timeline: [
        { date: 'Jan 2024', activity: 'Initial conceptualization and deployment for SECR Bilaspur crew operations' },
        { date: 'Feb 2025', activity: 'Added broadcast notices and Firebase push alerts' },
        { date: 'Jun 2025', activity: 'Integrated timed technical quiz tests and admin scoreboards' },
        { date: 'Sep - Oct 2026', activity: 'Added client caching, resource bookmarks, and mobile optimizations' }
      ]
    }
  },
  {
    id: 'GLANCE',
    imageSrc: GlanceMain,
    liveUrl: 'https://website-glance.vercel.app/',
    name: 'Glance',
    tag: 'Personal Start Page & Bookmark Launcher',
    colorGlow: 'rgba(0, 242, 254, 0.08)',
    brief:
      'A personal start page replacing browser bookmarks with categorized tiles, Spotlight search, favourites, Quick Launch groups, and custom image or video wallpapers.',
    description:
      'Fast personal start page built with React 18, instant local caching with background sync, Spotlight search, custom wallpapers, and Vercel serverless APIs.',
    highlights: [
      'Categorized Link Boards',
      'Spotlight Search & Quick Launch',
      'Image & Video Wallpapers'
    ],
    underTheHood: {
      stackLine: 'React 18 • Context API • Axios • Node.js • Express 4 (Vercel) • MongoDB Atlas • Mongoose 8 • JWT',
      bullets: [
        'Instant startup from localStorage paired with background sync so saved boards feel immediate',
        'Spotlight search overlay across personal tiles and categories with Google search fallback',
        'User JWT accounts plus short-lived admin login for curated starter sets, wallpapers, and CSV import/export'
      ]
    },
    moreImages: [
      GlanceSettings,
      GlanceSettingsII
    ],
    fullDetails: {
      intro:
        'Glance replaces scattered browser bookmark bars with a clean, visual start page. Users group links into categories, pin favourites, launch via Spotlight search, and customize image or video backgrounds.',
      features: {
        userFeatures: [
          'Categorized boards, pinned favourites, recent links, and Quick Launch groups',
          'Spotlight search across saved sites with instant web fallback',
          'Custom image, video, and theme backgrounds plus CSV bookmark import/export'
        ],
        adminFeatures: [
          'Separate short-lived admin login to curate shared starter sites and wallpapers',
          'Per-user edit locks protecting curated link collections'
        ]
      },
      techStack: {
        frontend: 'React 18, Context API, Axios, Framer Motion',
        backend: 'Node.js, Express 4 (Vercel Serverless)',
        database: 'MongoDB Atlas (Mongoose 8)',
        auth: 'JWT Auth + Short-Lived Admin Tokens',
        deployment: {
          frontend: 'Vercel',
          backend: 'Vercel'
        }
      },
      timeline: [
        { date: 'Oct 2024', activity: 'Initial build with categorized bookmark boards and JWT authentication' },
        { date: 'May - Jul 2026', activity: 'UI redesign adding Spotlight search, video wallpapers, and instant local cache' },
        { date: 'Sep - Oct 2026', activity: 'Added write-guard loading states and CSV bookmark import/export' }
      ]
    }
  },
  {
    id: 'Techno',
    imageSrc: TechnoMain,
    liveUrl: 'https://www.vamsheetechnoschool.com/',
    name: 'Vamshee Techno School Website',
    tag: 'Public School Portal & Admissions CMS',
    colorGlow: 'rgba(161, 0, 255, 0.08)',
    brief:
      'A public school website featuring online admissions with status tracking, flipbook digital notices, event galleries, an academic calendar, and a content admin panel.',
    description:
      'Live public website and admin CMS for Vamshee Techno School with online admissions tracking, page-flip notices, Google Calendar events, and GA4 telemetry.',
    highlights: [
      'Online Admissions & Tracking',
      'Flipbook Notices & Calendar',
      'Admin CMS + GA4 Telemetry'
    ],
    underTheHood: {
      stackLine:
        'React 18 • Framer Motion • Lenis • React-PageFlip • Bootstrap 5 • Node.js • Express 4 • MongoDB Atlas • Vercel',
      bullets: [
        'Online admission submission flow with application status tracking stored in MongoDB Atlas',
        'Interactive page-flip circular viewer and Google Calendar API integration for school events and holidays',
        '9-tab admin dashboard managing notices, galleries, academics, admissions, and inquiries with GA4 route tracking'
      ]
    },
    moreImages: [],
    fullDetails: {
      intro:
        'The Vamshee Techno School portal is a full-stack public school website built on React 18, Express, and MongoDB Atlas. It gives families online access to admissions, circulars, academic downloads, and school events while giving staff a centralized admin CMS.',
      features: {
        userFeatures: [
          'Online admission application form and application status lookup',
          'Notice board paired with an interactive page-flip PDF viewer',
          'Event galleries, academic resources, contact messages, and school calendar'
        ],
        adminFeatures: [
          'Multi-tab admin CMS for updating carousels, notices, galleries, and academics',
          'Admission application review and status controls',
          'Google Analytics 4 traffic and route tracking'
        ]
      },
      techStack: {
        frontend: 'React 18, Framer Motion, Lenis, React-PageFlip, Bootstrap 5',
        backend: 'Node.js, Express 4, Google Calendar API v3',
        database: 'MongoDB Atlas (Mongoose 8)',
        auth: 'JWT Admin Session',
        deployment: {
          frontend: 'Vercel',
          backend: 'Vercel'
        }
      },
      timeline: [
        { date: 'Dec 2023', activity: 'Launched public school portal, notice board, gallery, and admin CMS on vamsheetechnoschool.com' },
        { date: 'Feb 2025', activity: '2.0 update expanding online admission forms, status tracking, and school calendar' },
        { date: 'Jul 2026', activity: 'Restructured frontend pages, GA4 telemetry, and mobile layout' }
      ]
    }
  },
  {
    id: 'Helmet',
    imageSrc: HelmetMain,
    liveUrl: '',
    name: 'Helmet & License Plate Detection (Patent App. 202541127889)',
    tag: 'Official Indian Patent Application • Computer Vision',
    colorGlow: 'rgba(161, 0, 255, 0.08)',
    brief:
      'An automated traffic surveillance system published as Official Indian Patent Application 202541127889. Uses YOLO and OCR to detect riders without helmets and read license plates.',
    description:
      'Official Indian Patent Application 202541127889 (Published Jan 2026, co-inventor) using YOLO object detection and EasyOCR in Python and Streamlit.',
    highlights: [
      'Indian Patent App. 202541127889',
      'YOLO Helmet Detection',
      'OCR License Plate Reader'
    ],
    underTheHood: {
      stackLine: 'Python • YOLOv5 / YOLOv8 • EasyOCR • Streamlit',
      bullets: [
        'Official Indian Patent Application 202541127889 ("Automated Traffic Surveillance System for Helmet and License Plate Detection using Deep Learning")',
        'Co-inventor contribution covering system architecture, model training, and detection pipeline code',
        'Processes traffic images and video in Streamlit using YOLO detection and EasyOCR plate extraction'
      ]
    },
    moreImages: [],
    fullDetails: {
      intro:
        'Co-invented and built an automated traffic surveillance system published officially as Indian Patent Application 202541127889 (Filed Dec 2025, Published Jan 2026). The pipeline uses YOLO object detection and EasyOCR to detect riders without helmets and extract license plate text.',
      features: {
        userFeatures: [
          'Upload traffic footage or images to check rider helmet usage',
          'View bounding-box overlays and extracted license plate strings'
        ],
        adminFeatures: [
          'Inspect flagged non-compliant frames alongside recognized registration plates'
        ]
      },
      techStack: {
        frontend: 'Streamlit',
        backend: 'Python, YOLOv5 / YOLOv8, EasyOCR',
        database: 'Local Frame Processing',
        auth: 'None (Patent Prototype)',
        deployment: {
          frontend: 'Local / Streamlit',
          backend: 'Python Runtime'
        }
      },
      timeline: [
        { date: 'Oct 2024', activity: 'Trained YOLO detection models, integrated EasyOCR plate extraction, and built Streamlit UI' },
        { date: '17 Dec 2025', activity: 'Filed Indian Patent Application 202541127889 (Applicant: VIT)' },
        { date: '02 Jan 2026', activity: 'Published officially in the Indian Patent Journal' }
      ]
    }
  },
  {
    id: 'RRR-SECR',
    imageSrc: RRRMain,
    liveUrl: 'https://rrr-secr.vercel.app/',
    name: 'RRR – Railway Running Room',
    tag: 'Railway Running Room • Original Retired, Rebuild Live',
    colorGlow: 'rgba(161, 0, 255, 0.08)',
    brief:
      'A railway crew accommodation portal whose original production release logged 3,000+ entries before retirement, later rebuilt with modern occupancy boards and analytics (live).',
    description:
      'Railway crew accommodation tracking system: original production build logged 3,000+ entries before retirement, with a modernized rebuild live on rrr-secr.vercel.app.',
    highlights: [
      '3,000+ Entries Recorded',
      'Original Retired • Rebuild Live',
      'Occupancy Grid & Excel Reports'
    ],
    underTheHood: {
      stackLine: 'React • Node.js • Express • MongoDB Atlas • XLSX • JWT • Vercel',
      bullets: [
        'Original production deployment digitized running-room logbooks before transitioning to official government software',
        'Modernized live rebuild organizes station buildings and beds with color-coded availability boards',
        'Includes arrival/departure logs, peak-hour occupancy analytics, Excel exports, and light/dark themes on Vercel'
      ]
    },
    moreImages: [],
    fullDetails: {
      intro:
        'RRR digitized railway running-room check-ins and bed allocation in Bilaspur division, recording 3,000+ real crew entries during its production run before retirement. A modernized rebuild featuring visual bed grids and analytics is live at rrr-secr.vercel.app.',
      features: {
        userFeatures: [
          'Color-coded room and bed availability boards',
          'Check-in, check-out, and recent arrival/departure history'
        ],
        adminFeatures: [
          'Station, building, and room capacity setup',
          'Peak arrival hour and monthly occupancy analytics',
          'One-click Excel occupancy report exports'
        ]
      },
      techStack: {
        frontend: 'React, Custom CSS, Dark/Light Theme',
        backend: 'Node.js, Express.js, XLSX',
        database: 'MongoDB Atlas',
        auth: 'JWT Session Authentication',
        deployment: {
          frontend: 'Vercel',
          backend: 'Vercel'
        }
      },
      timeline: [
        { date: 'May 2024', activity: 'Built color-coded room occupancy boards, crew check-in/out logs, and Excel export' },
        { date: 'Nov 2024 - Apr 2025', activity: 'Production operation recording 3,000+ crew entries prior to retirement' },
        { date: 'Aug 2026', activity: 'Rebuilt into a modernized command center with analytics, arrivals views, and dual themes (live)' }
      ]
    }
  }
];

const PROJECT_CATEGORIES = [
  { id: 'all', label: 'All (8)' },
  { id: 'saas', label: 'SaaS & Business' },
  { id: 'desktop-ai', label: 'Desktop & AI' },
  { id: 'portals', label: 'Web & Portals' }
];

const CATEGORY_BY_ID = {
  SSS: 'saas',
  ABC: 'saas',
  CBT: 'desktop-ai',
  Helmet: 'desktop-ai',
  'CCC-SECR-BSP': 'portals',
  GLANCE: 'portals',
  Techno: 'portals',
  'RRR-SECR': 'portals'
};

export default function Projects() {
  const navigate = useNavigate();
  const [websites] = useState(projectsData);
  const [expandedCards, setExpandedCards] = useState({});
  const [activeCategory, setActiveCategory] = useState('all');
  const [slideIndices, setSlideIndices] = useState({});

  const filteredWebsites =
    activeCategory === 'all'
      ? websites
      : websites.filter((project) => CATEGORY_BY_ID[project.id] === activeCategory);

  const handleNavigate = (projectData) => {
    trackProjectOpen(projectData.id, projectData.name);
    navigate(`/project/${projectData.id}`, { state: { project: projectData } });
  };

  const stepSlide = (e, projectId, total, delta) => {
    e.stopPropagation();
    setSlideIndices((prev) => {
      const current = prev[projectId] || 0;
      return {
        ...prev,
        [projectId]: (current + delta + total) % total
      };
    });
  };

  const selectSlide = (e, projectId, idx) => {
    e.stopPropagation();
    setSlideIndices((prev) => ({
      ...prev,
      [projectId]: idx
    }));
  };

  const toggleUnderHood = (e, id) => {
    e.stopPropagation();
    setExpandedCards((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleCardPointerMove = (e) => {
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      if (window.matchMedia('(pointer: coarse)').matches) return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.06, delayChildren: 0.04 }
    }
  };

  const cardVariants = {
    hidden: { y: 18, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <>
      <Helmet>
        <title>Platforms &amp; Products | Vinay Vamshee</title>
        <meta
          name="description"
          content="Explore Vinay Vamshee's software platforms and products: School Scholastic System (SSS), CBT offline exam software, ABC Jewellery Console, CCC, Glance, Vamshee Techno School, Helmet Detection patent application, and RRR."
        />
        <meta property="og:title" content="Platforms & Products | Vinay Vamshee" />
        <meta
          property="og:description"
          content="Production web platforms, multi-tenant SaaS, offline desktop exam software, and applied computer vision systems built by Vinay Vamshee."
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://vinayvamsheeresume.vercel.app/Projects" />
      </Helmet>
      <div className="page-section">
        <div className="noise-overlay" />
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h2 className="section-title" variants={cardVariants}>
            Platforms &amp; Products
          </motion.h2>
          <motion.p className="section-subtitle" variants={cardVariants}>
            Production web platforms, multi-tenant SaaS, offline desktop exam software, and applied computer vision systems.
          </motion.p>

          <div className="projects-filter-bar" role="tablist" aria-label="Filter projects by category">
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={isSelected ? 'filter-chip active' : 'filter-chip'}
                  onClick={() => setActiveCategory(category.id)}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeProjectFilterPill"
                      className="filter-chip-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="filter-chip-label">{category.label}</span>
                </button>
              );
            })}
          </div>

          <div className="projects-container">
            <AnimatePresence mode="popLayout">
              {filteredWebsites.map((project) => {
                const isExpanded = Boolean(expandedCards[project.id]);
                const isFeatured =
                  activeCategory === 'all' && (project.id === 'SSS' || project.id === 'RRR-SECR');
                const projectImages = [project.imageSrc, ...(project.moreImages || [])].filter(Boolean);
                const activeSlideIdx = Math.min(slideIndices[project.id] || 0, Math.max(projectImages.length - 1, 0));
                const activeImageSrc = projectImages[activeSlideIdx] || project.imageSrc;

                const frameKind =
                  project.id === 'CBT'
                    ? 'desktop'
                    : project.id === 'Helmet'
                      ? 'patent'
                      : project.id === 'ABC'
                        ? 'private-web'
                        : 'web';

                const addressBarText =
                  frameKind === 'desktop'
                    ? 'CBT Exam Client.app • Offline LAN'
                    : frameKind === 'patent'
                      ? 'Indian Patent App • 202541127889'
                      : frameKind === 'private-web'
                        ? 'Private Retail & Ledger System'
                        : project.liveUrl
                          ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
                          : `project/${project.id.toLowerCase()}`;

                const statusKind = project.liveUrl
                  ? 'live'
                  : project.id === 'Helmet'
                    ? 'patent'
                    : 'private';

                return (
                  <motion.div
                    className={isFeatured ? 'project-section-card is-featured' : 'project-section-card'}
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 18, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.18 } }}
                    transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                    onMouseMove={handleCardPointerMove}
                    onClick={() => handleNavigate(project)}
                    style={{ cursor: 'pointer' }}
                  >
                    <div className="project-spotlight" aria-hidden="true" />
                    <div
                      className="project-glow"
                      style={{ background: `radial-gradient(circle, ${project.colorGlow} 0%, transparent 60%)` }}
                    />

                    <div className="project-details-left">
                      <div className="project-status-row">
                        <span className={`project-status-dot is-${statusKind}`} aria-hidden="true" />
                        <span className="project-label">{project.tag}</span>
                      </div>
                      <h3 className="project-name">{project.name}</h3>
                      <p className="project-desc-short">{project.brief}</p>

                      <div className="project-features-list">
                        {project.highlights &&
                          project.highlights.map((highlight, index) => (
                            <div className="project-feat" key={index}>
                              <svg width="14" height="14" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                <path
                                  d="M11.4669 3.72684C11.7175 3.91484 11.7686 4.27197 11.5806 4.52258L6.83059 10.8559C6.73778 10.9797 6.59628 11.0565 6.44211 11.0664C6.28794 11.0763 6.13651 11.0182 6.02647 10.9082L3.52647 8.40816C3.33121 8.2129 3.33121 7.89632 3.52647 7.70106C3.72173 7.50579 4.03831 7.50579 4.23358 7.70106L6.29903 9.76651L10.6712 3.93708C10.8592 3.68647 11.2163 3.63536 11.4669 3.72684Z"
                                  fill="currentColor"
                                  fillRule="evenodd"
                                  clipRule="evenodd"
                                ></path>
                              </svg>
                              <span>{highlight}</span>
                            </div>
                          ))}
                      </div>

                      <AnimatePresence initial={false}>
                        {isExpanded && project.underTheHood && (
                          <motion.div
                            className="under-hood-panel"
                            initial={{ opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                            onClick={(e) => e.stopPropagation()}
                          >
                            <div className="under-hood-stack">{project.underTheHood.stackLine}</div>
                            <ul className="under-hood-list">
                              {project.underTheHood.bullets.map((bullet, idx) => (
                                <li key={idx}>{bullet}</li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="project-cta-row">
                        <button
                          type="button"
                          className="under-hood-toggle"
                          aria-expanded={isExpanded}
                          onClick={(e) => toggleUnderHood(e, project.id)}
                        >
                          {isExpanded ? 'Hide tech overview ▴' : 'Tech overview ▾'}
                        </button>
                        <button
                          type="button"
                          className="btn-secondary"
                          style={{ border: 'none', background: 'transparent', padding: '0', textDecoration: 'underline' }}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleNavigate(project);
                          }}
                        >
                          View Details →
                        </button>
                      </div>
                    </div>

                    <div className="project-mockup-right">
                      <div className={`browser-frame frame-kind-${frameKind}`}>
                        <div className="browser-header">
                          {frameKind === 'desktop' ? (
                            <span className="frame-platform-badge is-desktop" aria-hidden="true">
                              <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                                <rect x="1.5" y="2.5" width="13" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
                                <path d="M5.5 13.5H10.5M8 11.5V13.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                              </svg>
                              Win/Mac
                            </span>
                          ) : frameKind === 'patent' ? (
                            <span className="frame-platform-badge is-patent" aria-hidden="true">
                              <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                                <path d="M8 1.5L13.5 3.8V7.6C13.5 10.9 11.2 13.6 8 14.5C4.8 13.6 2.5 10.9 2.5 7.6V3.8L8 1.5Z" stroke="currentColor" strokeWidth="1.4" />
                              </svg>
                              Patent
                            </span>
                          ) : (
                            <div className="browser-dots-group" aria-hidden="true">
                              <div className="browser-dot red" />
                              <div className="browser-dot yellow" />
                              <div className="browser-dot green" />
                            </div>
                          )}

                          <div className="browser-address">
                            {frameKind === 'private-web' && (
                              <svg className="address-lock-icon" width="10" height="10" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                                <rect x="3" y="7" width="10" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
                                <path d="M5 7V5C5 3.34 6.34 2 8 2C9.66 2 11 3.34 11 5V7" stroke="currentColor" strokeWidth="1.5" />
                              </svg>
                            )}
                            <span className="browser-address-text">{addressBarText}</span>
                          </div>

                          {projectImages.length > 1 && (
                            <div className="browser-slide-controls" onClick={(e) => e.stopPropagation()}>
                              <button
                                type="button"
                                className="browser-slide-btn"
                                aria-label={`Previous ${project.name} screenshot`}
                                onClick={(e) => stepSlide(e, project.id, projectImages.length, -1)}
                              >
                                ‹
                              </button>
                              <span className="browser-slide-count">
                                {activeSlideIdx + 1}/{projectImages.length}
                              </span>
                              <button
                                type="button"
                                className="browser-slide-btn"
                                aria-label={`Next ${project.name} screenshot`}
                                onClick={(e) => stepSlide(e, project.id, projectImages.length, 1)}
                              >
                                ›
                              </button>
                            </div>
                          )}
                        </div>

                        <div className="browser-content">
                          <AnimatePresence mode="wait">
                            <motion.img
                              key={activeImageSrc}
                              src={activeImageSrc}
                              alt={`${project.name} screen ${activeSlideIdx + 1}`}
                              className="browser-img"
                              initial={{ opacity: 0.4, scale: 1.015 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0.4 }}
                              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                            />
                          </AnimatePresence>

                          {projectImages.length > 1 && (
                            <div className="preview-dots-bar" onClick={(e) => e.stopPropagation()}>
                              {projectImages.slice(0, 6).map((_, dotIdx) => (
                                <button
                                  key={dotIdx}
                                  type="button"
                                  aria-label={`View snapshot ${dotIdx + 1}`}
                                  className={dotIdx === activeSlideIdx ? 'preview-dot is-active' : 'preview-dot'}
                                  onClick={(e) => selectSlide(e, project.id, dotIdx)}
                                />
                              ))}
                              {projectImages.length > 6 && (
                                <span className="preview-dot-more">+{projectImages.length - 6}</span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </>
  );
}
