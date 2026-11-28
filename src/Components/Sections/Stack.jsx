import React, { useRef } from 'react';
import useReveal from './useReveal';

const stackCategories = [
    {
        title: 'Frontend',
        skills: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap'],
    },
    {
        title: 'Backend & Database',
        skills: ['Node.js', 'Express.js', 'Python', 'Java', 'MongoDB', 'MySQL'],
    },
    {
        title: 'Frameworks & Tools',
        skills: ['Frappe Framework', 'Git', 'GitHub', 'Postman', 'Figma', 'VS Code'],
    },
    {
        title: 'Cloud',
        skills: ['CloudStack', 'AWS Basics'],
    },
];

export default function Stack() {
    const root = useRef(null);
    useReveal(root);

    return (
        <section className="du-section" id="stack" ref={root}>
            <div className="du-wrap">
                <div className="du-section__head rv">
                    <span className="du-eyebrow">03 — Toolkit</span>
                    <h2 className="du-section__title">Tech <em>stack</em></h2>
                    <p className="du-section__sub">The tools I reach for to design, build and ship.</p>
                </div>

                <div className="du-stack-grid">
                    {stackCategories.map((c, idx) => (
                        <div
                            className="du-card du-stack-cat rv"
                            key={c.title}
                            style={{ '--d': `${idx * 90}ms` }}
                        >
                            <div className="du-stack-cat__head">
                                <span className="du-stack-cat__num">0{idx + 1}</span>
                                <h3 className="du-stack-cat__title">{c.title}</h3>
                            </div>
                            <div className="du-stack-cloud">
                                {c.skills.map(s => (
                                    <span className="du-stack-pill" key={s}>{s}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
