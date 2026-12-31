import React from 'react';
import { Github, Linkedin } from 'lucide-react';
import Logo from './Logo';

const Footer = () => {
    return (
        <footer className="w-full bg-[#050505] border-t border-white/5 py-8 relative z-50">
            <div className="max-w-7xl mx-auto px-[30px] flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0">

                {/* Left Side: Name & Copyright */}
                <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6 text-center md:text-left">
                    <a href="#" className="block" aria-label="Back to top">
                        <Logo />
                    </a>
                    <span className="hidden md:block text-gray-800">|</span>
                    <p className="text-gray-500 text-sm">
                        © 2027. All rights reserved.
                    </p>
                </div>

                {/* Right Side: Social Icons */}
                <div className="flex items-center gap-5">
                    <a
                        href="https://github.com/codedev-mi"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="GitHub profile"
                        className="inline-flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-white transition-colors"
                    >
                        <Github size={18} />
                        <span className="hidden sm:inline">GitHub</span>
                    </a>
                    <a
                        href="https://www.linkedin.com/in/shruti-b-ab9414263/"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="LinkedIn profile"
                        className="inline-flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-blue-400 transition-colors"
                    >
                        <Linkedin size={18} />
                        <span className="hidden sm:inline">LinkedIn</span>
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
