import React from 'react';
import TextReveal from '../shared/TextReveal';
import styles from './Experience.module.css';

const Experience = () => {
    const experiences = [
        {
            
            
            role: 'Assess ',
            description: 'Understand your strengths, weaknesses, and opportunities',
        },
        {
          
            role: 'Architect',
            description: 'Create a structure that supports growth and inspires investor trust',

        },
        {
            
            role: 'Align',
            description: 'Match your financial strategy with your business goals',
        },
        {
            
            role: 'Accelerate',
            description: 'Put the plan into action and measure results',
        }
    ];

    return (
        <section id="experience" className={`section ${styles.experienceSection}`}>
            <div className={styles.content}>
                <div className={styles.header}>
                    <TextReveal as="h2" className="heading-large">
                    Opening Impact Statement

                    </TextReveal>
                    <TextReveal as="p" className={`text-body ${styles.subtitle}`} delay={0.2}>
                    For over 15 years, I’ve been trusted to guide leaders through complex business challenges — from securing funding to building systems that reduce risk. My role is not just to advise, but to stand beside you as you make decisions that shape the future of your business.

                    </TextReveal>
                </div>

                <div className={styles.timeline}>
                    {experiences.map((exp, index) => (
                        <TextReveal 
                            key={index}
                            as="div" 
                            className={styles.timelineItem}
                            delay={index * 0.1}
                        >
                            <div className={styles.timelineYear}>
                                <span>{exp.year}</span>
                            </div>
                            <div className={styles.timelineContent}>
                                <div className={styles.experienceHeader}>
                                    <h3 className={`heading-sub ${styles.role}`}>{exp.role}</h3>
                                    <span className={styles.company}>{exp.company}</span>
                                </div>
                                <p className={styles.description}>{exp.description}</p>
                                <div className={styles.technologies}>
                                    {exp.technologies.map((tech, idx) => (
                                        <span key={idx} className={styles.tech}>
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </TextReveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;