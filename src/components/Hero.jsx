import React, { useEffect, useRef, useState } from 'react';
import { Github, Linkedin, ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import gsap from 'gsap';

const DYNAMIC_WORDS = [
    { word: 'thinks.', label: 'Generative AI & LLM Apps', gradient: 'from-fuchsia-400 via-purple-400 to-cyan-400' },
    { word: 'sees.', label: 'Computer Vision & OCR', gradient: 'from-cyan-400 via-blue-400 to-purple-400' },
    { word: 'defends.', label: 'Published Security Research', gradient: 'from-purple-400 via-fuchsia-400 to-pink-400' },
    { word: 'scales.', label: 'Full-Stack Web Engineering', gradient: 'from-pink-400 via-fuchsia-400 to-indigo-400' }
];

const QUICK_STATS = [
    { value: '12', label: 'Featured Builds' },
    { value: '2×', label: 'Published Papers' },
    { value: '80+', label: 'Lighthouse Score' },
    { value: '8.12', label: 'MCA CGPA' }
];

const Hero = () => {
    const heroRef = useRef(null);
    const [wordIndex, setWordIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setWordIndex((prev) => (prev + 1) % DYNAMIC_WORDS.length);
        }, 2800);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline();

            tl.fromTo(
                '.hero-tag',
                { y: 18, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.85, ease: 'power3.out' }
            );

            tl.fromTo(
                '.hero-title',
                { y: 36, opacity: 0 },
                { y: 0, opacity: 1, duration: 1.05, ease: 'power4.out' },
                '-=0.6'
            );

            tl.fromTo(
                '.hero-summary',
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' },
                '-=0.7'
            );

            tl.fromTo(
                '.hero-stats',
                { y: 16, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' },
                '-=0.55'
            );

            tl.fromTo(
                '.hero-actions',
                { y: 18, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.75, ease: 'power2.out' },
                '-=0.5'
            );

            tl.fromTo(
                '.hero-social',
                { opacity: 0 },
                { opacity: 1, duration: 1.1, ease: 'power2.out' },
                '-=0.4'
            );
        }, heroRef);
        return () => ctx.revert();
    }, []);

    const active = DYNAMIC_WORDS[wordIndex];

    return (
        <section
            id="hero"
            ref={heroRef}
            className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-20"
        >
            {/* Background Grid & Ambient Orbs */}
            <div className="absolute inset-0 bg-grid-pattern opacity-[0.035] pointer-events-none" />
            <div className="absolute top-[18%] left-1/2 -translate-x-1/2 w-[720px] h-[360px] bg-purple-600/15 blur-[130px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[16%] right-[12%] w-[320px] h-[320px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />

            <div className="relative z-10 max-w-5xl w-full text-center flex flex-col items-center">
                {/* Availability Pill */}
                <div className="hero-tag inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md mb-8 shadow-lg shadow-black/20">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                    </span>
                    <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-gray-200">
                        Shruti Bhangale
                    </span>
                    <span className="text-white/20">•</span>
                    <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-accent">
                        Open to Work
                    </span>
                </div>

                {/* Kinetic Headline */}
                <h1 className="hero-title text-5xl sm:text-7xl md:text-8xl font-bold text-white tracking-tighter leading-[0.98] mb-5">
                    <span className="block">Software that</span>
                    <span className="block mt-1">
                        <span className="text-gray-500 italic font-light mr-4 sm:mr-5 pr-1">ships &amp;</span>
                        <span
                            key={active.word}
                            className={`hero-word-swap animate-gradient-text inline-block bg-gradient-to-r ${active.gradient} bg-clip-text text-transparent pb-2`}
                        >
                            {active.word}
                        </span>
                    </span>
                </h1>

                {/* Subtle Dynamic Context Label */}
                <div className="hero-summary h-6 mb-7 flex items-center justify-center">
                    <span
                        key={active.label}
                        className="hero-word-swap inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.24em] text-gray-400/90"
                    >
                        <Sparkles size={12} className="text-accent" />
                        {active.label}
                    </span>
                </div>

                {/* Grounded, Distinctive Summary */}
                <div className="hero-summary max-w-2xl mx-auto mb-8 px-2">
                    <p className="text-lg md:text-xl text-gray-400 leading-relaxed font-light">
                        Full Stack &amp; AI Engineer crafting fast web products with{' '}
                        <span className="text-white font-medium">React, Next.js &amp; Python</span>.
                        From <span className="text-white font-medium">real-time vision models</span> to{' '}
                        <span className="text-white font-medium">crowd dashboards</span> and{' '}
                        <span className="text-white font-medium">published phishing-detection research</span>,
                        I turn complex ideas into software people love using.
                    </p>
                </div>

                {/* Verified Proof Strip */}
                <div className="hero-stats grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-2xl mb-9">
                    {QUICK_STATS.map((stat) => (
                        <div
                            key={stat.label}
                            className="px-4 py-3 rounded-2xl bg-white/[0.025] border border-white/[0.07] backdrop-blur-sm hover:border-accent/30 transition-colors duration-300"
                        >
                            <div className="text-xl md:text-2xl font-bold text-white tracking-tight">
                                {stat.value}
                            </div>
                            <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-gray-500 mt-0.5">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTAs */}
                <div className="hero-actions flex flex-wrap justify-center gap-4 mb-14">
                    <a
                        href="#projects"
                        className="group inline-flex items-center gap-2 bg-white text-black px-8 py-3.5 rounded-full font-bold hover:bg-accent hover:text-white transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl shadow-white/5 hover:shadow-fuchsia-500/25"
                    >
                        <span>Explore My Work</span>
                        <ArrowUpRight
                            size={18}
                            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                    </a>
                    <a
                        href="#contact"
                        className="inline-flex items-center gap-2 bg-white/[0.03] border border-white/15 text-white px-8 py-3.5 rounded-full font-medium hover:bg-white/[0.08] hover:border-white/30 transition-all duration-300 backdrop-blur-sm"
                    >
                        Start a Conversation
                    </a>
                </div>

                {/* Social Pills */}
                <div className="hero-social flex flex-wrap justify-center gap-3 text-gray-400">
                    <a
                        href="https://github.com/codedev-mi"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/[0.07] bg-white/[0.02] text-xs font-mono hover:text-white hover:border-white/20 transition-all hover:-translate-y-0.5"
                    >
                        <Github size={14} /> GitHub
                    </a>
                    {/* LinkedIn profile from uploaded resume */}
                    <a
                        href="https://www.linkedin.com/in/shruti-b-ab9414263/"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/[0.07] bg-white/[0.02] text-xs font-mono hover:text-white hover:border-white/20 transition-all hover:-translate-y-0.5"
                    >
                        <Linkedin size={14} /> LinkedIn
                    </a>
                </div>
            </div>

            {/* Scroll Cue */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30 animate-pulse">
                <span className="text-[10px] uppercase tracking-[0.4em] font-bold">Scroll</span>
                <ArrowDown size={14} />
            </div>
        </section>
    );
};

export default Hero;
