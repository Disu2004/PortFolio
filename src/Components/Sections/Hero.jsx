import React, { useRef, useEffect } from 'react';
import profileImage from '../../assets/image.png';
import { publicUrl } from '../../utils/publicUrl';

const ribbon = [
    'React.js', 'Node.js', 'Express', 'MongoDB', 'Python', 'Flask', 'Figma',
    'MySQL', 'Frappe', 'AWS', 'JavaScript', 'Git',
];

export default function Hero() {
    const stage = useRef(null);

    // soft mouse-follow tilt for the portrait (desktop only)
    useEffect(() => {
        const el = stage.current;
        if (!el || !window.matchMedia('(hover: hover)').matches) return;
        let raf = 0;
        const move = e => {
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(() => {
                const r = el.getBoundingClientRect();
                const x = (e.clientX - r.left) / r.width - 0.5;
                const y = (e.clientY - r.top) / r.height - 0.5;
                el.style.setProperty('--mx', x.toFixed(3));
                el.style.setProperty('--my', y.toFixed(3));
            });
        };
        const leave = () => { el.style.setProperty('--mx', 0); el.style.setProperty('--my', 0); };
        el.addEventListener('mousemove', move);
        el.addEventListener('mouseleave', leave);
        return () => {
            cancelAnimationFrame(raf);
            el.removeEventListener('mousemove', move);
            el.removeEventListener('mouseleave', leave);
        };
    }, []);

    return (
        <>
            <section className="du-hero" id="home">
                <div className="du-hero__left">
                    <div className="du-avail du-hero-in" style={{ '--d': '0ms' }}>
                        <span className="du-avail__dot" />
                        Open to new opportunities
                    </div>

                    <h1 className="du-hero__name">
                        <span className="du-hero-in" style={{ '--d': '100ms' }}>Dishant</span>
                        <span className="du-hero__name--accent du-hero-in" style={{ '--d': '220ms' }}>Upadhyay</span>
                    </h1>

                    <p className="du-hero__roles du-hero-in" style={{ '--d': '340ms' }}>
                        <span>Software Engineer</span>
                        <span>Full-Stack Developer</span>
                        <span>UI/UX Designer</span>
                    </p>

                    <p className="du-hero__bio du-hero-in" style={{ '--d': '420ms' }}>
                        I craft digital experiences that are fast, elegant and impactful —
                        from pixel-perfect interfaces to robust backend systems.
                    </p>

                    <div className="du-hero__cta du-hero-in" style={{ '--d': '500ms' }}>
                        <a href="#contact" className="du-btn du-btn--primary">Let's talk <i>→</i></a>
                        <a href={publicUrl('Dishant_Upadhyay_Resume.pdf')} download className="du-btn du-btn--ghost">
                            Download CV
                        </a>
                    </div>

                    <div className="du-hero__stats du-hero-in" style={{ '--d': '580ms' }}>
                        <div className="du-hero__stat">
                            <span className="du-hero__stat-num">8.93</span>
                            <span className="du-hero__stat-label">CGPA</span>
                        </div>
                        <div className="du-hero__stat">
                            <span className="du-hero__stat-num">4+</span>
                            <span className="du-hero__stat-label">Projects</span>
                        </div>
                        <div className="du-hero__stat">
                            <span className="du-hero__stat-num">1<sup>st</sup></span>
                            <span className="du-hero__stat-label">Class Distinction</span>
                        </div>
                    </div>
                </div>

                <div className="du-hero__right du-hero-in" style={{ '--d': '200ms' }} ref={stage}>
                    <div className="du-hero__blob" />
                    <div className="du-hero__arch">
                        <img src={profileImage} alt="Dishant Upadhyay" className="du-hero__img" />
                    </div>

                    <svg className="du-hero__sticker" viewBox="0 0 120 120" aria-hidden="true">
                        <defs>
                            <path id="du-circle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
                        </defs>
                        <text>
                            <textPath href="#du-circle" textLength="270" lengthAdjust="spacing">• Available for work • Open to hire •</textPath>
                        </text>
                        <circle cx="60" cy="60" r="10" />
                    </svg>

                    <div className="du-hero__chip du-hero__chip--a"><b>⚡</b> Full-Stack</div>
                    <div className="du-hero__chip du-hero__chip--b"><b>🎓</b> First Class</div>
                </div>
            </section>

            <div className="du-ribbon" aria-hidden="true">
                <div className="du-ribbon__track">
                    {[...ribbon, ...ribbon].map((t, i) => (
                        <span key={i}>{t}<em>✦</em></span>
                    ))}
                </div>
            </div>
        </>
    );
}
