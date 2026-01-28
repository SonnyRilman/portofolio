import { useState, useEffect } from 'react';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav
            className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] sm:w-[90%] md:w-auto transition-all duration-500 rounded-full ${isScrolled
                ? 'bg-gray-900/60 backdrop-blur-md border border-white/10 shadow-2xl shadow-blue-500/10 py-2 sm:py-3 px-4 sm:px-6'
                : 'bg-transparent border border-transparent py-4 sm:py-6'
                }`}
        >
            <div className="flex items-center justify-between gap-4 md:gap-8">
                {/* Logo Section - Custom ASSR Typography */}
                <a href="#home" className="flex items-center gap-2 group shrink-0 relative overflow-visible">
                    <div className="relative flex items-center justify-center px-6 py-2">
                        {/* Swoosh Effect */}
                        <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-400 to-transparent -rotate-12 blur-[1px] opacity-70 group-hover:opacity-100 transition-opacity"></div>

                        {/* ASSR Text Logo */}
                        <h1 className="text-xl sm:text-2xl font-black italic tracking-tight" style={{ fontFamily: 'sans-serif' }}>
                            <span className="bg-gradient-to-r from-blue-500 via-cyan-300 to-blue-500 bg-[length:200%_auto] animate-gradient bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(59,130,246,0.5)] pr-2 pl-1">
                                ASSR
                            </span>
                        </h1>

                        {/* Sparkle Effects */}
                        <span className="absolute -top-1 -right-1 w-2 h-2 bg-white rounded-full blur-[1px] animate-pulse"></span>
                        <span className="absolute bottom-0 -left-1 w-1.5 h-1.5 bg-blue-300 rounded-full blur-[0.5px] animate-ping"></span>
                    </div>
                </a>

                {/* Desktop Menu */}
                <ul className="hidden md:flex items-center bg-white/5 rounded-full px-2 py-1 border border-white/5 backdrop-blur-sm">
                    {navLinks.map((item) => (
                        <li key={item.name}>
                            <a
                                href={item.href}
                                className="relative px-4 py-1.5 text-sm font-medium text-gray-300 hover:text-white transition-all duration-300 rounded-full hover:bg-white/10 block"
                            >
                                {item.name}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Actions & Mobile Menu Toggle */}
                <div className="flex items-center gap-3">
                    {/* Hire Me Button - RESTORED */}
                    <a
                        href="/cv/Albertus_Sony_CV.pdf"
                        download
                        className="hidden md:inline-flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-bold text-xs sm:text-sm transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25 border border-white/10"
                    >
                        <span>Hire Me</span>
                        <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    </a>

                    {/* Mobile Menu Toggle Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden relative w-10 h-10 flex items-center justify-center text-white bg-white/5 rounded-full border border-white/10 hover:bg-white/10 transition-all"
                    >
                        <div className="w-5 flex flex-col items-center gap-1.5">
                            <span className={`h-0.5 bg-current transition-all duration-300 ${isMobileMenuOpen ? 'w-5 rotate-45 translate-y-2' : 'w-5'}`}></span>
                            <span className={`h-0.5 bg-current transition-all duration-300 ${isMobileMenuOpen ? 'w-0 opacity-0' : 'w-3'}`}></span>
                            <span className={`h-0.5 bg-current transition-all duration-300 ${isMobileMenuOpen ? 'w-5 -rotate-45 -translate-y-2' : 'w-5'}`}></span>
                        </div>
                    </button>
                </div>
            </div>

            {/* Mobile Menu Dropdown - Floating Style */}
            <div
                className={`md:hidden absolute top-full left-0 right-0 mt-2 bg-gray-900/90 backdrop-blur-2xl border border-white/10 rounded-2xl overflow-hidden transition-all duration-300 origin-top shadow-xl ${isMobileMenuOpen ? 'max-h-96 opacity-100 scale-100' : 'max-h-0 opacity-0 scale-95'
                    }`}
            >
                <ul className="p-4 space-y-2">
                    {navLinks.map((item) => (
                        <li key={item.name}>
                            <a
                                href={item.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="block px-4 py-3 text-center text-sm font-medium text-gray-300 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-300"
                            >
                                {item.name}
                            </a>
                        </li>
                    ))}
                    <li className="pt-2 border-t border-white/10 mt-2">
                        <a
                            href="/cv/Albertus_Sony_CV.pdf"
                            download
                            className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-bold text-sm"
                        >
                            Hire Me
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                        </a>
                    </li>
                </ul>
            </div>
        </nav>
    );
}
