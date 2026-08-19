import React from 'react';
import './Contact.css';

const Contact = () => {
    return (
        <footer data-testid="Contact" id="contact" className="contact">
            <div className="section-inner">
                <h2 className="contact-title">Get in Touch</h2>
                <p className="contact-blurb">
                    Open to entry-level Software Development Engineer roles.
                </p>
                <ul className="contact-list">
                    <li><a href="tel:+972548378533">054-837-8533</a></li>
                    <li><a href="mailto:orenongil1@gmail.com">orenongil1@gmail.com</a></li>
                    <li>
                        <a
                            href="https://www.linkedin.com/in/oren-ongil-b59233367/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            LinkedIn
                        </a>
                    </li>
                    <li>
                        <a href="https://github.com/OrenOngil1" target="_blank" rel="noreferrer">
                            GitHub
                        </a>
                    </li>
                </ul>
            </div>
        </footer>
    );
};

export default Contact;
