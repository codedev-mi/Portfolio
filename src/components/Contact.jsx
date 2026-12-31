import React, { useEffect, useRef, useState } from 'react';
import { Linkedin, Github, Send, AlertCircle, RotateCcw } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const WEB3FORMS_ACCESS_KEY = '3bf7620b-026c-4013-9a92-d3490f168834';

const Contact = () => {
    const sectionRef = useRef(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.contact-item',
                { y: 30, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    stagger: 0.15,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 80%'
                    }
                }
            );
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setErrorMessage('');

        const formData = new FormData(e.target);

        // Honeypot check: silently ignore bots
        if (formData.get('botcheck')) {
            setIsSubmitting(false);
            return;
        }

        formData.append('access_key', WEB3FORMS_ACCESS_KEY);
        formData.append('subject', 'New Portfolio Inquiry — SB Portfolio');
        formData.append('from_name', 'SB Portfolio Contact Form');

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: { Accept: 'application/json' },
                body: formData
            });

            let data = null;
            try {
                data = await response.json();
            } catch {
                throw new Error('Unexpected response from mail service. Please try again in a moment.');
            }

            if (response.ok && data?.success) {
                setIsSubmitted(true);
                e.target.reset();
            } else {
                setErrorMessage(
                    data?.message || 'Unable to send your message right now. Please try again.'
                );
            }
        } catch (error) {
            setErrorMessage(
                error instanceof Error && error.message
                    ? error.message
                    : 'Network error while sending your message. Please check your connection and try again.'
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" ref={sectionRef} className="py-32 px-6 md:px-20 max-w-7xl mx-auto border-t border-white/5">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                {/* Left Side: Direct CTA */}
                <div>
                    <span className="contact-item text-accent font-mono tracking-widest uppercase text-xs mb-4 block">
                        Connection
                    </span>
                    <h2 className="contact-item text-6xl md:text-8xl font-bold text-white mb-10 tracking-tighter leading-none">
                        Let's Talk <br />
                        <span className="text-gray-500 italic">Projects.</span>
                    </h2>

                    <p className="contact-item text-xl text-gray-400 font-light leading-relaxed mb-12 max-w-md">
                        Have a challenge you'd like to discuss? Send a message using the form and I'll get back to you — or connect directly on GitHub and LinkedIn.
                    </p>

                    <div className="contact-item flex flex-wrap gap-4 pt-2">
                        <a
                            href="https://github.com/codedev-mi"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="GitHub profile"
                            className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-white/[0.03] border border-white/10 text-sm text-gray-300 hover:text-white hover:border-white/25 transition-all"
                        >
                            <Github size={20} />
                            <span>GitHub</span>
                        </a>
                        <a
                            href="https://www.linkedin.com/in/shruti-b-ab9414263/"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="LinkedIn profile"
                            className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-white/[0.03] border border-white/10 text-sm text-gray-300 hover:text-blue-400 hover:border-blue-400/30 transition-all"
                        >
                            <Linkedin size={20} />
                            <span>LinkedIn</span>
                        </a>
                    </div>
                </div>

                {/* Right Side: Minimal Form */}
                <div className="contact-item bg-[#0d0d0d] p-8 sm:p-10 rounded-3xl border border-white/5" aria-live="polite">
                    {isSubmitted ? (
                        <div className="h-full flex flex-col items-center justify-center text-center py-16">
                            <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mb-6 text-accent">
                                <Send size={24} />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">Message Received</h3>
                            <p className="text-gray-400 mb-8 max-w-xs">
                                Thanks for reaching out! I'll get back to you within 24 hours.
                            </p>
                            <button
                                type="button"
                                onClick={() => setIsSubmitted(false)}
                                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-white/15 text-sm text-gray-300 hover:text-white hover:border-white/30 transition-colors"
                            >
                                <RotateCcw size={14} />
                                Send Another Message
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-8">
                            {/* Spam protection honeypot */}
                            <input
                                type="checkbox"
                                name="botcheck"
                                className="hidden"
                                tabIndex={-1}
                                autoComplete="off"
                                aria-hidden="true"
                            />

                            <div className="space-y-1">
                                <label htmlFor="contact-name" className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-1">
                                    Full Name
                                </label>
                                <input
                                    id="contact-name"
                                    type="text"
                                    name="name"
                                    required
                                    minLength={2}
                                    placeholder="Your name"
                                    className="w-full bg-transparent border-b border-white/10 py-3 text-white outline-none focus:border-accent transition-all font-light text-lg"
                                />
                            </div>

                            <div className="space-y-1">
                                <label htmlFor="contact-email" className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-1">
                                    Email Address
                                </label>
                                <input
                                    id="contact-email"
                                    type="email"
                                    name="email"
                                    required
                                    placeholder="you@example.com"
                                    className="w-full bg-transparent border-b border-white/10 py-3 text-white outline-none focus:border-accent transition-all font-light text-lg"
                                />
                            </div>

                            <div className="space-y-1">
                                <label htmlFor="contact-message" className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-1">
                                    Message
                                </label>
                                <textarea
                                    id="contact-message"
                                    name="message"
                                    required
                                    minLength={10}
                                    rows="4"
                                    placeholder="Briefly describe your project or opportunity..."
                                    className="w-full bg-transparent border-b border-white/10 py-3 text-white outline-none focus:border-accent transition-all font-light text-lg resize-none"
                                />
                            </div>

                            {errorMessage && (
                                <div
                                    role="alert"
                                    className="flex items-start gap-2.5 px-4 py-3 rounded-2xl bg-red-500/10 border border-red-500/30 text-sm text-red-300"
                                >
                                    <AlertCircle size={18} className="shrink-0 mt-0.5" />
                                    <span>{errorMessage}</span>
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-white text-black font-bold py-4 rounded-full hover:bg-accent hover:text-white transition-all transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed mt-4"
                            >
                                {isSubmitting ? 'Transmitting...' : 'Send Inquiry'}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Contact;
