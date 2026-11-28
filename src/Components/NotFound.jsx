import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './CSS/portfolio.css';

export default function NotFound() {
    useEffect(() => {
        try {
            const saved = localStorage.getItem('du-theme') || 'light';
            document.documentElement.setAttribute('data-theme', saved);
        } catch {
            document.documentElement.setAttribute('data-theme', 'light');
        }
    }, []);

    return (
        <main className="du-notfound">
            <span className="du-eyebrow">Error 404</span>
            <h1 className="du-notfound__code">404</h1>
            <h2 className="du-notfound__title">Page not <em>found</em></h2>
            <p className="du-notfound__desc">
                The page you’re looking for doesn’t exist or has been moved.
            </p>
            <Link to="/" className="du-btn du-btn--primary">
                Back to Home <i>→</i>
            </Link>
        </main>
    );
}
