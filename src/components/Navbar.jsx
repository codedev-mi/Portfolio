import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, FileText } from 'lucide-react';
import Logo from './Logo';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'About', href: '#about' },
        { name: 'Expertise', href: '#expertise' },
        { name: 'Projects', href: '#projects' },
        { name: 'Experience', href: '#experience' },
        { name: 'Contact', href: '#contact' },
        { name: 'Resume', href: '/Shruti_Bhangale_Resume.pdf', external: true },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#050505]/80 backdrop-blur-md border-b border-white/5' : 'bg-transparent py-6'}`}>
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex items-center justify-between h-16">
                    {/* Logo with Gradient */}
                    <div className="flex-shrink-0">
                        <a href="#" className="block">
                            <Logo />
                        </a>
                    </div>

                    {/* Centered Links */}
                    <div className="hidden md:flex items-center space-x-8 absolute left-1/2 -translate-x-1/2">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                target={link.external ? '_blank' : undefined}
                                rel={link.external ? 'noopener noreferrer' : undefined}
                                className={`text-sm font-medium transition-colors inline-flex items-center gap-1.5 ${
                                    link.external
                                        ? 'text-accent hover:text-white'
                                        : 'text-gray-400 hover:text-white'
                                }`}
                            >
                                {link.external && <FileText size={14} />}
                                {link.name}
                            </a>
                        ))}
                    </div>

                    {/* Right Button */}
                    <div className="hidden md:block">
                        <a href="#contact" className="flex items-center gap-2 bg-[#1a1a1a] border border-white/10 hover:border-white/30 text-white px-5 py-2 rounded-lg text-sm font-medium transition-all group">
                            Let's Talk
                            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-white focus:outline-none"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {isOpen && (
                <div className="absolute top-16 left-0 w-full bg-[#050505] border-b border-white/5 shadow-xl md:hidden">
                    <div className="flex flex-col p-4 space-y-4">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                target={link.external ? '_blank' : undefined}
                                rel={link.external ? 'noopener noreferrer' : undefined}
                                className={`font-medium inline-flex items-center gap-2 ${
                                    link.external
                                        ? 'text-accent hover:text-white'
                                        : 'text-gray-400 hover:text-white'
                                }`}
                                onClick={() => setIsOpen(false)}
                            >
                                {link.external && <FileText size={15} />}
                                {link.name}
                            </a>
                        ))}
                        <a href="#contact" className="text-gradient font-bold pt-4 border-t border-white/5">
                            Let's Talk →
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
