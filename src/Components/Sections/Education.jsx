import React, { useRef } from 'react';
import useReveal from './useReveal';

const education = [
    {
        period: '2022 — 2026',
        company: 'Marwadi University',
        role: 'B.Tech — Computer Engineering',
        tag: 'Degree',
        tagClass: 'tag-rose',
        big: '8.93',
        bigLabel: 'CGPA / 10',
        highlight: 'First Class Distinction',
        desc: 'Specialisation in full-stack development, machine learning fundamentals, and software design.',
        accent: '#f43f5e',
    },
    {
        period: '2019 — 2021',
        company: 'Govt. Boys High School, Veraval',
        role: 'HSC — Science Stream',
        tag: 'HSC',
        tagClass: 'tag-orange',
        big: '77%',
        bigLabel: 'GSEB',
        desc: 'Physics, Chemistry and Mathematics as core subjects.',
        accent: '#f97316',
    },
    {
        period: 'Until 2019',
        company: 'Maniben Kotak High School',
        role: 'SSC — Secondary School',
        tag: 'SSC',
        tagClass: 'tag-slate',
        big: '75%',
        bigLabel: 'GSEB',
        desc: 'Strong academic foundation in core secondary subjects.',
        accent: '#64748b',
    },
];

export default function Education() {
    const root = useRef(null);
    useReveal(root);

    return (
        <section className="du-section du-section--tint" id="education" ref={root}>
            <div className="du-wrap">
                <div className="du-section__head rv">
                    <span className="du-eyebrow">02 — Academic Background</span>
                    <h2 className="du-section__title">My <em>education</em></h2>
                </div>

                <div className="du-edu-grid">
                    {education.map((e, i) => (
                        <article
                            className={`du-card du-edu-card rv ${i === 0 ? 'du-edu-card--lead' : ''}`}
                            key={i}
                            style={{ '--d': `${i * 110}ms`, '--card-accent': e.accent }}
                        >
                            <div className="du-edu-card__top">
                                <span className={`du-tag ${e.tagClass}`}>{e.tag}</span>
                                <span className="du-edu-card__period">{e.period}</span>
                            </div>

                            <div className="du-edu-card__big">
                                <strong>{e.big}</strong>
                                <span>{e.bigLabel}</span>
                            </div>

                            <h3 className="du-edu-card__school">{e.company}</h3>
                            <p className="du-edu-card__role">{e.role}</p>
                            {e.highlight && <div className="du-edu-card__highlight">{e.highlight}</div>}
                            <p className="du-edu-card__desc">{e.desc}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
