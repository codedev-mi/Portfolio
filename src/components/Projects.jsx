import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
    ExternalLink,
    Github,
    Folder,
    Smartphone,
    Database,
    Brain,
    ShieldCheck,
    Hand,
    Activity,
    Sparkles,
    ArrowUpRight,
    Users,
    FileSpreadsheet,
    ShoppingBag,
    Layers,
    Stethoscope
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import crowdwiseCover from '../assets/crowdwise_cover.jpg';
import signLanguageCover from '../assets/sign_language_cover.jpg';
import phishingCover from '../assets/phishing_detection_cover.jpg';

gsap.registerPlugin(ScrollTrigger);

const FILTERS = ['All', 'AI & ML', 'Full Stack', 'Computer Vision'];

// Live demo projects are placed FIRST in both "All" and every category tab.
// Grid math on lg:grid-cols-3 when All is active: 3 featured (2 cols each) + 9 standard (1 col each) = 15 slots (5 full rows).
// Row 1: CrowdWise (2, Live) + GrowEasy (1, Live)
// Row 2: CodoFile (1, Live) + EmployeeHub (1, Live) + Frosty Delights (1, Live)
// Row 3: Code Reviewer (1) + Sign Language Detection (2, image-right)
// Row 4: AI-Based Phishing Detection (2, image-left) + Health Assistant (1)
// Row 5: LiteApp (1) + PHP SaaS Starter Kit (1) + Hospital Management System (1)
const projects = [
    {
        id: 'crowdwise',
        title: 'CrowdWise – AI Dashboard',
        tagline: 'AI Safety Command Center',
        badge: 'Featured · Live',
        badgeDot: true,
        featured: true,
        category: 'Full Stack',
        desc: 'Real-time crowd monitoring and disaster management dashboard built during SunHacks — featuring live heatmaps, AI-driven evacuation suggestions, incident updates, and Clerk authentication.',
        tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'MongoDB', 'Clerk'],
        image: crowdwiseCover,
        icon: <Activity size={20} className="text-fuchsia-400" />,
        spotColor: 'rgba(217, 70, 239, 0.7)',
        spotFill: 'rgba(217, 70, 239, 0.16)',
        badgeStyle: 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-400/30',
        links: {
            github: 'https://github.com/codedev-mi/CrowdWiseAI',
            demo: 'https://crowd-wise-ai-eight.vercel.app'
        }
    },
    {
        id: 'groweasy',
        title: 'GrowEasy AI CSV Importer',
        tagline: 'AI Schema Mapper',
        badge: 'Live Demo',
        badgeDot: true,
        category: 'AI & ML',
        desc: 'AI-powered CSV importer that maps arbitrary spreadsheets, column layouts, and formatting rules directly into a standardized CRM schema with Docker support.',
        tech: ['TypeScript', 'AI Mapping', 'Docker', 'Full Stack'],
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=900&auto=format&fit=crop',
        icon: <FileSpreadsheet size={20} className="text-emerald-400" />,
        spotColor: 'rgba(52, 211, 153, 0.65)',
        spotFill: 'rgba(52, 211, 153, 0.14)',
        badgeStyle: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
        links: {
            github: 'https://github.com/codedev-mi/GrowEasy_Task',
            demo: 'https://grow-easy-task.vercel.app'
        }
    },
    {
        id: 'codofile',
        title: 'CodoFile',
        tagline: 'Online Editor + OCR',
        badge: 'Live Demo',
        badgeDot: true,
        category: 'Computer Vision',
        desc: 'Advanced multi-language code editor equipped with voice-to-text dictation and image OCR extraction capabilities.',
        tech: ['JavaScript', 'OCR', 'Voice-to-Text', 'Multi-Language'],
        image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=900&auto=format&fit=crop',
        icon: <Folder size={20} className="text-blue-400" />,
        spotColor: 'rgba(96, 165, 250, 0.65)',
        spotFill: 'rgba(96, 165, 250, 0.14)',
        badgeStyle: 'bg-blue-500/15 text-blue-300 border-blue-400/30',
        links: {
            github: 'https://github.com/codedev-mi/codo-file',
            demo: 'https://codo-file.vercel.app'
        }
    },
    {
        id: 'employee-hub',
        title: 'EmployeeHub',
        tagline: 'Management Dashboard',
        badge: 'Live Demo',
        badgeDot: true,
        category: 'Full Stack',
        desc: 'Modern employee management dashboard with React 18 & Vite featuring CRUD records, search, dark mode, and authentication.',
        tech: ['React 18', 'Vite', 'JavaScript', 'Dark Mode'],
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=900&auto=format&fit=crop',
        icon: <Users size={20} className="text-sky-400" />,
        spotColor: 'rgba(56, 189, 248, 0.65)',
        spotFill: 'rgba(56, 189, 248, 0.14)',
        badgeStyle: 'bg-sky-500/15 text-sky-300 border-sky-400/30',
        links: {
            github: 'https://github.com/codedev-mi/EmployeeHub',
            demo: 'https://employee-hub-seven-taupe.vercel.app'
        }
    },
    {
        id: 'frosty-delights',
        title: 'Frosty Delights',
        tagline: 'Ice Cream E-Commerce App',
        badge: 'Live Demo',
        badgeDot: true,
        category: 'Full Stack',
        desc: 'Responsive ice cream ordering platform where customers browse flavors, book tables, and place orders with cart logic and checkout.',
        tech: ['HTML/CSS', 'PHP', 'Cart Logic', 'Razorpay'],
        image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=900&auto=format&fit=crop',
        icon: <Smartphone size={20} className="text-pink-400" />,
        spotColor: 'rgba(244, 114, 182, 0.65)',
        spotFill: 'rgba(244, 114, 182, 0.14)',
        badgeStyle: 'bg-pink-500/15 text-pink-300 border-pink-400/30',
        links: {
            github: 'https://github.com/codedev-mi/Frosty-Delights',
            demo: 'https://frosty-delights-4b1l.onrender.com/'
        }
    },
    {
        id: 'code-reviewer',
        title: 'Code Reviewer',
        tagline: 'AI-Powered Analysis',
        category: 'AI & ML',
        desc: 'Automated code review system using Google Gemini AI for smart refactoring suggestions and clean-code feedback.',
        tech: ['Google Gemini AI', 'React.js', 'Node.js', 'REST API'],
        image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=900&auto=format&fit=crop',
        icon: <Brain size={20} className="text-purple-400" />,
        spotColor: 'rgba(192, 132, 252, 0.65)',
        spotFill: 'rgba(192, 132, 252, 0.14)',
        badgeStyle: 'bg-purple-500/15 text-purple-300 border-purple-400/30',
        links: { github: 'https://github.com/codedev-mi/Code-Reviewer', demo: '#' }
    },
    {
        id: 'sign-language',
        title: 'Sign Language Detection',
        tagline: 'Computer Vision • Deep Learning',
        badge: 'Real-Time CV',
        featured: true,
        reverseMedia: true,
        category: 'Computer Vision',
        desc: 'AI-powered sign language recognition app capturing real-time webcam gestures with OpenCV and classifying them into readable text via a TensorFlow/Keras CNN served on Flask.',
        tech: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'Flask'],
        image: signLanguageCover,
        icon: <Hand size={20} className="text-cyan-400" />,
        spotColor: 'rgba(34, 211, 238, 0.65)',
        spotFill: 'rgba(34, 211, 238, 0.14)',
        badgeStyle: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/30',
        links: {
            github: 'https://github.com/codedev-mi/Language_Detector',
            demo: '#'
        }
    },
    {
        id: 'phishing-detection',
        title: 'AI-Based Phishing Detection',
        tagline: 'Published Research • Security AI',
        badge: 'IJIRT 2026',
        featured: true,
        category: 'AI & ML',
        desc: 'AI-driven phishing detection research published in IJIRT Journal (2026), analyzing suspicious URLs and malicious web patterns to prevent credential attacks.',
        tech: ['Python', 'Machine Learning', 'URL Analysis', 'Security AI'],
        image: phishingCover,
        icon: <ShieldCheck size={20} className="text-purple-400" />,
        spotColor: 'rgba(168, 85, 247, 0.7)',
        spotFill: 'rgba(168, 85, 247, 0.16)',
        badgeStyle: 'bg-purple-500/15 text-purple-300 border-purple-400/30',
        // TODO: Add repo & direct IJIRT paper links when published online
        links: { github: '#', demo: '#' }
    },
    {
        id: 'health-assistant',
        title: 'Health Assistant',
        tagline: 'Medical AI Chat',
        category: 'AI & ML',
        desc: 'Intelligent chatbot for symptom analysis and guided wellness advice powered by Google Gemini and Streamlit.',
        tech: ['Python', 'Gemini API', 'Streamlit', 'Conversational AI'],
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=900&auto=format&fit=crop',
        icon: <Database size={20} className="text-teal-400" />,
        spotColor: 'rgba(45, 212, 191, 0.65)',
        spotFill: 'rgba(45, 212, 191, 0.14)',
        badgeStyle: 'bg-teal-500/15 text-teal-300 border-teal-400/30',
        links: { github: 'https://github.com/codedev-mi/AI-Health-Assistant', demo: '#' }
    },
    {
        id: 'liteapp',
        title: 'LiteApp Quick-Commerce',
        tagline: 'Multi-App Grocery Ecosystem',
        category: 'Full Stack',
        desc: 'End-to-end grocery delivery ecosystem spanning Customer mobile app, Admin panel, Delivery app, and Prisma-powered backend built with React Native & Expo.',
        tech: ['React Native', 'Expo', 'Prisma ORM', 'JavaScript'],
        image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=900&auto=format&fit=crop',
        icon: <ShoppingBag size={20} className="text-amber-400" />,
        spotColor: 'rgba(251, 191, 36, 0.6)',
        spotFill: 'rgba(251, 191, 36, 0.13)',
        badgeStyle: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
        links: { github: 'https://github.com/codedev-mi/LiteAPP', demo: '#' }
    },
    {
        id: 'saas-starter',
        title: 'PHP SaaS Starter Kit',
        tagline: 'Boilerplate & Admin Suite',
        category: 'Full Stack',
        desc: 'Modular PHP 8+ SaaS starter kit featuring API endpoints, admin dashboard scaffolding, environment configuration, and clean routing.',
        tech: ['PHP 8+', 'REST API', 'Admin Panel', 'SaaS'],
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=900&auto=format&fit=crop',
        icon: <Layers size={20} className="text-indigo-400" />,
        spotColor: 'rgba(129, 140, 248, 0.65)',
        spotFill: 'rgba(129, 140, 248, 0.14)',
        badgeStyle: 'bg-indigo-500/15 text-indigo-300 border-indigo-400/30',
        links: { github: 'https://github.com/codedev-mi/saas-starter-kit', demo: '#' }
    },
    {
        id: 'hospital-mgmt',
        title: 'Hospital Management System',
        tagline: 'Desktop Application',
        category: 'Full Stack',
        desc: 'Java Swing desktop application for managing patients, doctors, and appointments with a database-driven dashboard.',
        tech: ['Java', 'Java Swing', 'Database', 'Desktop App'],
        image: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?q=80&w=900&auto=format&fit=crop',
        icon: <Stethoscope size={20} className="text-rose-400" />,
        spotColor: 'rgba(251, 113, 133, 0.6)',
        spotFill: 'rgba(251, 113, 133, 0.13)',
        badgeStyle: 'bg-rose-500/15 text-rose-300 border-rose-400/30',
        links: { github: 'https://github.com/codedev-mi/Hospital-Management-System', demo: '#' }
    }
];

const ProjectCard = ({ project, index, isHeroLayout }) => {
    const cardRef = useRef(null);

    const handleMouseMove = (e) => {
        const el = cardRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        el.style.setProperty('--mx', `${x}px`);
        el.style.setProperty('--my', `${y}px`);

        const px = x / rect.width - 0.5;
        const py = y / rect.height - 0.5;
        const maxTilt = isHeroLayout ? 4 : 7;
        const rotateX = (-py * maxTilt).toFixed(2);
        const rotateY = (px * maxTilt).toFixed(2);
        el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    };

    const handleMouseLeave = () => {
        const el = cardRef.current;
        if (!el) return;
        el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    };

    const hasGithub = project.links.github && project.links.github !== '#';
    const hasDemo = project.links.demo && project.links.demo !== '#';
    const reverseMedia = isHeroLayout && project.reverseMedia;

    return (
        <article
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                '--spot-color': project.spotColor,
                '--spot-fill': project.spotFill,
                animationDelay: `${Math.min(index, 8) * 55}ms`,
                transformStyle: 'preserve-3d'
            }}
            className={`spotlight-card project-card-enter group relative flex flex-col bg-[#0b0b0d]/95 rounded-3xl overflow-hidden border border-white/[0.07] transition-[transform,box-shadow,border-color] duration-300 ease-out will-change-transform hover:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] ${
                isHeroLayout
                    ? `md:col-span-2 lg:col-span-2 ${reverseMedia ? 'lg:flex-row-reverse' : 'lg:flex-row'} min-h-[340px]`
                    : 'h-full'
            }`}
        >
            {/* Cursor-follow radial interior glow */}
            <div className="spotlight-glow absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10" />

            {/* Media Area */}
            <div
                className={`relative overflow-hidden bg-[#070709] ${
                    isHeroLayout ? 'h-56 md:h-64 lg:h-auto lg:w-[52%] shrink-0' : 'h-48 shrink-0'
                }`}
            >
                <div
                    className={`absolute inset-0 z-10 pointer-events-none ${
                        isHeroLayout
                            ? reverseMedia
                                ? 'bg-gradient-to-t from-[#0b0b0d] via-transparent to-transparent lg:bg-gradient-to-l lg:from-transparent lg:via-transparent lg:to-[#0b0b0d]'
                                : 'bg-gradient-to-t from-[#0b0b0d] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#0b0b0d]'
                            : 'bg-gradient-to-t from-[#0b0b0d] via-[#0b0b0d]/25 to-transparent'
                    }`}
                />

                <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 opacity-85 group-hover:opacity-100"
                />

                {/* Top-left Status Badge */}
                {project.badge && (
                    <span
                        className={`absolute top-4 left-4 z-20 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-semibold uppercase tracking-widest border backdrop-blur-md ${project.badgeStyle}`}
                    >
                        {project.badgeDot && (
                            <span className="relative flex h-1.5 w-1.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
                            </span>
                        )}
                        {project.badge}
                    </span>
                )}

                {/* Top-right Icon Pill */}
                <div className="absolute top-4 right-4 z-20 bg-black/60 backdrop-blur-md p-2.5 rounded-2xl border border-white/10 transition-transform duration-300 group-hover:scale-110 group-hover:border-white/25">
                    {project.icon}
                </div>
            </div>

            {/* Content Area */}
            <div className={`relative z-20 flex flex-col flex-1 ${isHeroLayout ? 'p-7 md:p-9 justify-between' : 'p-6'}`}>
                <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="text-[11px] font-mono text-gray-400 uppercase tracking-[0.2em]">
                            {project.tagline}
                        </span>
                        {isHeroLayout && (
                            <Sparkles size={15} className="text-fuchsia-400/80 shrink-0" />
                        )}
                    </div>

                    <h3
                        className={`font-bold text-white tracking-tight mb-3 transition-colors duration-300 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 ${
                            isHeroLayout ? 'text-2xl md:text-3xl leading-tight' : 'text-xl leading-snug'
                        }`}
                    >
                        {project.title}
                    </h3>

                    <p className={`text-gray-400 leading-relaxed mb-5 ${isHeroLayout ? 'text-sm md:text-[15px]' : 'text-sm'}`}>
                        {project.desc}
                    </p>

                    {/* Tech Stack Pills */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                        {project.tech.map((item) => (
                            <span
                                key={item}
                                className="px-2.5 py-1 text-[10px] font-mono tracking-wide uppercase text-gray-300/90 bg-white/[0.04] border border-white/[0.08] rounded-full transition-colors duration-300 group-hover:bg-white/[0.07] group-hover:border-white/15 group-hover:text-white"
                            >
                                {item}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Footer Links */}
                <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/[0.06] mt-auto">
                    <div className="flex items-center gap-4">
                        {hasGithub ? (
                            <a
                                href={project.links.github}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/90 hover:text-accent transition-colors"
                            >
                                <Github size={15} />
                                <span>Source</span>
                            </a>
                        ) : (
                            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-white/35">
                                <Github size={14} />
                                <span>Paper / Soon</span>
                            </span>
                        )}

                        {hasDemo ? (
                            <a
                                href={project.links.demo}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-white transition-colors"
                            >
                                <ExternalLink size={15} />
                                <span>Live Demo</span>
                            </a>
                        ) : (
                            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-white/30">
                                Demo Soon
                            </span>
                        )}
                    </div>

                    {(hasDemo || hasGithub) && (
                        <a
                            href={hasDemo ? project.links.demo : project.links.github}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Open ${project.title}`}
                            className="w-8 h-8 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-white/60 transition-all duration-300 group-hover:bg-white group-hover:text-black group-hover:border-white"
                        >
                            <ArrowUpRight size={15} />
                        </a>
                    )}
                </div>
            </div>
        </article>
    );
};

const Projects = () => {
    const sectionRef = useRef(null);
    const headerRef = useRef(null);
    const [activeFilter, setActiveFilter] = useState('All');

    const counts = useMemo(() => {
        return FILTERS.reduce((acc, filter) => {
            acc[filter] =
                filter === 'All'
                    ? projects.length
                    : projects.filter((p) => p.category === filter).length;
            return acc;
        }, {});
    }, []);

    const filteredProjects = useMemo(() => {
        const list =
            activeFilter === 'All'
                ? projects
                : projects.filter((p) => p.category === activeFilter);
        // Always prioritize live-demo projects first inside every tab
        return [...list].sort((a, b) => {
            const aLive = a.links.demo && a.links.demo !== '#' ? 1 : 0;
            const bLive = b.links.demo && b.links.demo !== '#' ? 1 : 0;
            return bLive - aLive;
        });
    }, [activeFilter]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                headerRef.current,
                { y: 30, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.9,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 82%'
                    }
                }
            );
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section id="projects" ref={sectionRef} className="py-28 px-6 md:px-20 max-w-7xl mx-auto border-t border-white/5 relative">
            {/* Subtle Ambient Backdrop Glow */}
            <div className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 w-[620px] h-[260px] bg-purple-600/10 blur-[130px] rounded-full" />

            {/* Header + Filter Bar */}
            <div ref={headerRef} className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
                <div>
                    <span className="text-accent font-mono tracking-widest uppercase text-xs mb-4 block">
                        Selected Builds &amp; Research
                    </span>
                    <h2 className="text-5xl md:text-6xl font-bold text-white tracking-tighter leading-none">
                        Featured <span className="text-gray-500 italic">Work</span>
                    </h2>
                    <p className="text-gray-400 text-base md:text-lg font-light mt-4 max-w-xl">
                        Live deployed apps featured first — followed by AI tools, computer vision models, and published security research.
                    </p>
                </div>

                {/* Interactive Category Filter Pills */}
                <div
                    role="tablist"
                    aria-label="Filter projects by category"
                    className="flex flex-wrap gap-2 bg-white/[0.03] border border-white/[0.08] p-1.5 rounded-2xl backdrop-blur-md w-fit"
                >
                    {FILTERS.map((filter) => {
                        const isActive = activeFilter === filter;
                        return (
                            <button
                                key={filter}
                                role="tab"
                                aria-selected={isActive}
                                onClick={() => setActiveFilter(filter)}
                                className={`px-3.5 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all duration-300 flex items-center gap-2 ${
                                    isActive
                                        ? 'bg-white text-black shadow-lg shadow-white/10'
                                        : 'text-gray-400 hover:text-white hover:bg-white/[0.06]'
                                }`}
                            >
                                <span>{filter}</span>
                                <span
                                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md ${
                                        isActive
                                            ? 'bg-black/10 text-black/75'
                                            : 'bg-white/[0.06] text-gray-500'
                                    }`}
                                >
                                    {counts[filter]}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Bento Grid */}
            <div key={activeFilter} className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((project, index) => (
                    <ProjectCard
                        key={project.id}
                        project={project}
                        index={index}
                        isHeroLayout={activeFilter === 'All' && Boolean(project.featured)}
                    />
                ))}
            </div>
        </section>
    );
};

export default Projects;
