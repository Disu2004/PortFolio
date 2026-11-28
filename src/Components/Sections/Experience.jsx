import React, { useRef } from 'react';
import useReveal from './useReveal';

const experience = [
    {
        period: 'Oct 2025 — Present',
        company: 'STP Web Hosting',
        tag: 'Full-Time · Current',
        tagClass: 'tag-green',
        accent: '#22c55e',
        roles: [
            {
                title: 'Jr. Software Developer',
                type: 'Full-Time',
                period: 'Jun 2026 — Present',
                desc: 'Building and maintaining scalable web applications, custom modules, and business workflows using Python and the Frappe Framework.',
            },
            {
                title: 'Software Developer Intern',
                type: 'Internship',
                period: 'Oct 2025 — May 2026',
                desc: 'Contributed to backend workflows, API integrations, and custom features in Python and the Frappe Framework before converting full-time.',
            },
        ],
    },
    {
        period: 'Jun 2024 — Jul 2024',
        company: 'HackVeda',
        role: 'Java Developer Intern',
        tag: 'Internship',
        tagClass: 'tag-sky',
        desc: '2 months intensive internship focused on Java development, object-oriented programming, and building real-world projects under mentorship.',
        accent: '#38bdf8',
    },
];

export default function Experience() {
    const root = useRef(null);
    useReveal(root);

    return (
        <section className="du-section" id="experience" ref={root}>
            <div className="du-split">
                <div className="du-section__head rv">
                    <span className="du-eyebrow">01 — Work Experience</span>
                    <h2 className="du-section__title">Where I've <em>worked</em></h2>
                    <p className="du-section__sub">Real products, real clients, and a lot of shipped code.</p>
                </div>

                <div className="du-tl">
                    {experience.map((e, i) => (
                        <article
                            className="du-tl__item rv"
                            key={i}
                            style={{ '--d': `${i * 120}ms`, '--card-accent': e.accent }}
                        >
                            <span className="du-tl__dot" />
                            <div className="du-card du-exp-card">
                                <div className="du-exp-card__top">
                                    <span className="du-exp-card__period">{e.period}</span>
                                    <span className={`du-tag ${e.tagClass}`}>{e.tag}</span>
                                </div>
                                <h3 className="du-exp-card__company">{e.company}</h3>
                                {e.roles ? (
                                    <div className="du-exp-roles">
                                        {e.roles.map((r) => (
                                            <div className="du-exp-role-item" key={r.title}>
                                                <div className="du-exp-role-item__head">
                                                    <p className="du-exp-card__role">{r.title}</p>
                                                    <span className="du-exp-role-item__meta">
                                                        {r.type} · {r.period}
                                                    </span>
                                                </div>
                                                <p className="du-exp-card__desc">{r.desc}</p>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <>
                                        <p className="du-exp-card__role">{e.role}</p>
                                        <p className="du-exp-card__desc">{e.desc}</p>
                                    </>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
