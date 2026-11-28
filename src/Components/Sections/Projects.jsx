import React, { useRef } from 'react';
import useReveal from './useReveal';

const projects = [
    {
        img: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=900&q=80',
        title: 'PlaceSmart',
        subtitle: 'Placement Preparation Platform',
        desc: 'Comprehensive placement prep with curated DSA problems, aptitude tests, mock interviews, and company-specific roadmaps.',
        tags: ['React', 'Node.js', 'MongoDB', 'Express'],
        num: '01',
        link: 'https://github.com/Disu2004',
        tone: '#ff5a36',
    },
    {
        img: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=900&q=80',
        title: 'Movie Recommender',
        subtitle: 'ML-Powered Discovery Engine',
        desc: 'Collaborative filtering recommendation engine with an interactive React frontend for personalised movie discovery.',
        tags: ['React', 'Flask', 'Python', 'ML'],
        num: '02',
        link: 'https://github.com/Disu2004',
        tone: '#2f7d5b',
    },
    {
        img: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=900&q=80',
        title: 'MyStocks',
        subtitle: 'Stock Market Tracker',
        desc: 'Full CRUD stock app with live price simulation, portfolio tracking, and watchlist management.',
        tags: ['React', 'Node.js', 'MongoDB', 'REST API'],
        num: '03',
        link: 'https://github.com/Disu2004',
        tone: '#e0a21a',
    },
    {
        img: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=900&q=80',
        title: 'GSRTC UI Clone',
        subtitle: 'Figma Redesign',
        desc: 'Full UI/UX overhaul of the Gujarat GSRTC bus booking portal, modernising the entire user journey and visual system.',
        tags: ['Figma', 'UI/UX', 'Prototyping'],
        num: '04',
        link: 'https://github.com/Disu2004',
        tone: '#6d5bd0',
    },
];

export default function Projects() {
    const root = useRef(null);
    useReveal(root);

    return (
        <section className="du-section du-section--tint" id="projects" ref={root}>
            <div className="du-wrap">
                <div className="du-section__head rv">
                    <span className="du-eyebrow">04 — Featured Work</span>
                    <h2 className="du-section__title">Selected <em>projects</em></h2>
                </div>

                <div className="du-proj-stack">
                    {projects.map((p, i) => (
                        <a
                            href={p.link}
                            target="_blank"
                            rel="noreferrer"
                            className="du-proj"
                            key={p.title}
                            style={{ '--i': i, '--tone': p.tone }}
                        >
                            <div className="du-proj__body">
                                <div className="du-proj__top">
                                    <span className="du-proj__num">{p.num}</span>
                                    <span className="du-proj__arrow">↗</span>
                                </div>
                                <h3 className="du-proj__title">{p.title}</h3>
                                <p className="du-proj__subtitle">{p.subtitle}</p>
                                <p className="du-proj__desc">{p.desc}</p>
                                <div className="du-proj__tags">
                                    {p.tags.map(t => <span key={t}>{t}</span>)}
                                </div>
                            </div>
                            <div className="du-proj__media">
                                <img src={p.img} alt={p.title} loading="lazy" />
                            </div>
                        </a>
                    ))}
                </div>

                <div className="du-proj-more rv">
                    <a
                        className="du-btn du-btn--ghost"
                        href="https://github.com/Disu2004?tab=repositories"
                        target="_blank"
                        rel="noreferrer"
                    >
                        View all on GitHub →
                    </a>
                </div>
            </div>
        </section>
    );
}
