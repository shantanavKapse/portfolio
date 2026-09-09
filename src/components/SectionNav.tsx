'use client';

import { useState, useEffect } from 'react';

const sections = [
    { id: 'hero', label: 'Home' },
    { id: 'services', label: 'Capabilities' },
    { id: 'projects', label: 'Work' },
    { id: 'experience', label: 'Experience' },
    { id: 'articles', label: 'Writing' },
    { id: 'contact', label: 'Contact' },
];

export default function SectionNav() {
    const [activeSection, setActiveSection] = useState('hero');

    useEffect(() => {
        const observers: IntersectionObserver[] = [];

        sections.forEach(({ id }) => {
            const element = document.getElementById(id);
            if (!element) return;

            const observer = new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) {
                        setActiveSection(id);
                    }
                },
                { threshold: 0.3 }
            );

            observer.observe(element);
            observers.push(observer);
        });

        return () => {
            observers.forEach((obs) => obs.disconnect());
        };
    }, []);

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <>
            {/* Fixed Logo */}
            <div
                className="fixed-logo"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                style={{ fontFamily: 'var(--font-cursive), cursive', fontSize: '1.5rem', fontWeight: 700 }}
            >
                SK.
            </div>

            {/* Dot Navigation */}
            <nav className="section-nav" aria-label="Section navigation">
                {sections.map(({ id, label }) => (
                    <button
                        key={id}
                        onClick={() => scrollToSection(id)}
                        className={`section-nav-dot ${activeSection === id ? 'active' : ''}`}
                        aria-label={`Navigate to ${label}`}
                        aria-current={activeSection === id ? 'true' : undefined}
                    >
                        <span className="nav-label">{label}</span>
                    </button>
                ))}
            </nav>
        </>
    );
}
