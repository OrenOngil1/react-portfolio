import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section data-testid="Hero" className="hero">
            <div className="section-inner">
                <img
                    src="/profile.jpg"
                    alt="Oren Ongil"
                    className="hero-image"
                />
                <h1 className="hero-title">Oren Ongil</h1>
                <p className="hero-subtitle">
                    Computer Science B.Sc. - Ben-Gurion University of the Negev
                </p>
                <p className="hero-summary">
                    I build backend services in TypeScript and Node.js - REST APIs,
                    authentication, PostgreSQL schema design - and work close to the metal
                    in C and C++. Just finished my final semester and looking for an entry-level
                    Software Development Engineer role.
                </p>
                <div className="hero-actions">
                    <a className="hero-button" href="#projects">View projects</a>
                    <a className="hero-button hero-button-ghost" href="#contact">Get in touch</a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
