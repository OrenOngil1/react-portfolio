import React from 'react';
import './Education.css';

const coursework = [
    'Operating Systems',
    'Systems Programming',
    'Database Systems',
    'Computer Graphics',
    'Applied Deep Learning',
];

const Education = () => {
    return (
        <section data-testid="Education" id="education" className="education">
            <div className="section-inner">
                <h2 className="section-title">Education</h2>
                <div className="education-detail">
                    <h3 className="education-degree">B.Sc. in Computer Science</h3>
                    <ul className="education-meta">
                        <li>Ben-Gurion University of the Negev</li>
                        <li>2023–2026</li>
                        <li>GPA 85.3/100</li>
                    </ul>
                    <div className="education-coursework">
                        <span className="education-coursework-label">Selected coursework</span>
                        <ul className="education-coursework-list">
                            {coursework.map((course) => (
                                <li key={course}>{course}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Education;
