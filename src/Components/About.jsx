import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import './CSS/portfolio.css';

import Navbar from './Sections/Navbar';
import Hero from './Sections/Hero';
import Experience from './Sections/Experience';
import Education from './Sections/Education';
import Stack from './Sections/Stack';
import Projects from './Sections/Projects';
import Contact from './Sections/Contact';
import Footer from './Sections/Footer';

export default function About() {
    const { hash } = useLocation();

    useEffect(() => {
        if (!hash) return;
        const target = document.getElementById(hash.slice(1));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    }, [hash]);

    return (
        <div className="du-root">
            <Navbar />
            <Hero />
            <Experience />
            <Education />
            <Stack />
            <Projects />
            <Contact />
            <Footer />
        </div>
    );
}
