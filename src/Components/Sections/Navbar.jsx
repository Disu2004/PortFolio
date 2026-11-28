import React, { useState, useEffect } from 'react';
import { publicUrl } from '../../utils/publicUrl';
import { navLinks } from './navLinks';

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [active, setActive] = useState('');
    const [theme, setTheme] = useState(() => {
        try { return localStorage.getItem('du-theme') || 'light'; } catch { return 'light'; }
    });

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        try { localStorage.setItem('du-theme', theme); } catch { /* ignore */ }
    }, [theme]);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // highlight the link of the section currently in view
    useEffect(() => {
        const io = new IntersectionObserver(
            entries => entries.forEach(e => e.isIntersecting && setActive(e.target.id)),
            { rootMargin: '-45% 0px -50% 0px' }
        );
        navLinks.forEach(n => {
            const el = document.getElementById(n.toLowerCase());
            if (el) io.observe(el);
        });
        const home = document.getElementById('home');
        if (home) io.observe(home);
        return () => io.disconnect();
    }, []);

    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [menuOpen]);

    const toggleTheme = () => setTheme(t => (t === 'dark' ? 'light' : 'dark'));

    return (
        <header className={`du-nav ${scrolled ? 'du-nav--scrolled' : ''}`}>
            <nav className="du-nav__pill">
                <a href="#home" className="du-nav__logo" onClick={() => setMenuOpen(false)}>
                    dishant<span>.</span>
                </a>

                <ul className={`du-nav__links ${menuOpen ? 'du-nav__links--open' : ''}`}>
                    {navLinks.map((n, i) => (
                        <li key={n} style={{ '--i': i }}>
                            <a
                                href={`#${n.toLowerCase()}`}
                                className={active === n.toLowerCase() ? 'is-active' : ''}
                                onClick={() => setMenuOpen(false)}
                            >
                                {n}
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="du-nav__right">
                    <button className="du-icon-btn" onClick={toggleTheme} aria-label="Toggle theme">
                        {theme === 'dark' ? '☀' : '☾'}
                    </button>
                    <a href={publicUrl('Dishant_Upadhyay_Resume.pdf')} download className="du-nav__resume">
                        Resume ↓
                    </a>
                    <button
                        className={`du-burger ${menuOpen ? 'du-burger--open' : ''}`}
                        onClick={() => setMenuOpen(v => !v)}
                        aria-label="Toggle menu"
                        aria-expanded={menuOpen}
                    >
                        <span /><span />
                    </button>
                </div>
            </nav>
        </header>
    );
}
