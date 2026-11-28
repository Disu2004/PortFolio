import React from 'react';
import { navLinks } from './navLinks';

export default function Footer() {
    return (
        <footer className="du-footer">
            <div className="du-footer__inner">
                <div className="du-footer__top">
                    <p className="du-footer__tagline">Turning ideas into digital experiences.</p>
                    <div className="du-footer__links">
                        {navLinks.map(n => (
                            <a key={n} href={`#${n.toLowerCase()}`}>{n}</a>
                        ))}
                        <a href="#home">Back to top ↑</a>
                    </div>
                </div>

                <div className="du-footer__giant" aria-hidden="true">Dishant<em>.</em></div>

                <p className="du-footer__copy">© {new Date().getFullYear()} Dishant Upadhyay</p>
            </div>
        </footer>
    );
}
