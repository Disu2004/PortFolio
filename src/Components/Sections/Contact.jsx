import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import useReveal from './useReveal';

export default function Contact() {
    const [toast, setToast] = useState({ show: false, success: true });
    const [sending, setSending] = useState(false);
    const form = useRef();
    const root = useRef(null);
    useReveal(root);

    const showToast = (success) => {
        setToast({ show: true, success });
        setTimeout(() => setToast({ show: false, success: true }), 4000);
    };

    const sendEmail = (e) => {
        e.preventDefault();
        setSending(true);
        emailjs.sendForm('service_nicinac', 'template_liecrop', form.current, {
            publicKey: 'xxa5TfoomBMBFVawf',
        })
        .then(() => { showToast(true); form.current.reset(); })
        .catch(err => { console.error(err); showToast(false); })
        .finally(() => setSending(false));
    };

    return (
        <section className="du-section du-section--ink" id="contact" ref={root}>
            {/* ── Toast ── */}
            <div className={`du-toast ${toast.show ? 'du-toast--show' : ''} ${toast.success ? '' : 'du-toast--err'}`}>
                <span className="du-toast__icon">{toast.success ? '✓' : '✕'}</span>
                <div>
                    <p className="du-toast__title">{toast.success ? 'Message sent!' : 'Send failed'}</p>
                    <p className="du-toast__sub">{toast.success ? "I'll get back to you soon." : 'Please try again later.'}</p>
                </div>
            </div>

            <div className="du-wrap du-contact">
                <div className="du-contact__left">
                    <span className="du-eyebrow rv">05 — Let's Talk</span>
                    <h2 className="du-contact__title rv" style={{ '--d': '80ms' }}>
                        Have an idea?<br />Let's make it <em>real</em>.
                    </h2>
                    <p className="du-section__sub rv" style={{ '--d': '140ms' }}>
                        Open to freelance work, full-time roles, and interesting collaborations.
                    </p>

                    <a href="mailto:dishantu2004@gmail.com" className="du-contact__mail rv" style={{ '--d': '200ms' }}>
                        dishantu2004@gmail.com <span>↗</span>
                    </a>

                    <ul className="du-contact__list rv" style={{ '--d': '260ms' }}>
                        <li><a href="tel:+919327149074"><b>☎</b><span>+91 93271 49074</span></a></li>
                        <li>
                            <a
                                href="https://www.google.com/maps?q=Veraval,Gujarat,India"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <b>📍</b><span>Veraval, Gujarat, India</span>
                            </a>
                        </li>
                    </ul>

                    <div className="du-socials rv" style={{ '--d': '320ms' }}>
                        <a href="https://github.com/Disu2004" target="_blank" rel="noreferrer" className="du-social" aria-label="GitHub">
                            <i className="fab fa-github" />
                        </a>
                        <a href="https://www.linkedin.com/in/dishant-upadhyay-857425269" target="_blank" rel="noreferrer" className="du-social" aria-label="LinkedIn">
                            <i className="fab fa-linkedin" />
                        </a>
                        <a href="https://www.instagram.com/dish_ant2004/" target="_blank" rel="noreferrer" className="du-social" aria-label="Instagram">
                            <i className="fab fa-instagram" />
                        </a>
                    </div>
                </div>

                <form
                    ref={form}
                    onSubmit={sendEmail}
                    className="du-contact-form rv"
                    style={{ '--d': '160ms' }}
                >
                    <div className="du-form-row">
                        <div className="du-field">
                            <label htmlFor="user_name">Name</label>
                            <input id="user_name" type="text" name="user_name" placeholder="Your name" required />
                        </div>
                        <div className="du-field">
                            <label htmlFor="user_email">Email</label>
                            <input id="user_email" type="email" name="user_email" placeholder="your@email.com" required />
                        </div>
                    </div>
                    <div className="du-field">
                        <label htmlFor="message">Message</label>
                        <textarea id="message" name="message" rows="5" placeholder="Tell me about your project..." required />
                    </div>
                    <button type="submit" className="du-btn du-btn--primary du-btn--wide" disabled={sending}>
                        {sending ? <><span className="du-spinner" /> Sending…</> : <>Send Message <i>→</i></>}
                    </button>
                </form>
            </div>
        </section>
    );
}
