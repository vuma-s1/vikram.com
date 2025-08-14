import React from 'react';
import TextReveal from '../shared/TextReveal';
import styles from './About.module.css';

const About = () => {
    return (
        <section className={`section ${styles.aboutSection}`}>
            <div className={styles.content}>
                <div className={styles.leftColumn}>
                    <TextReveal as="h2" className={`mb-large ${styles.aboutHeading}`}>
                        About Me
                    </TextReveal>
                    <div className={styles.imageContainer}>
                        <img src="/images/Untitled design (5)[1].png" alt="Professional headshot" className={styles.aboutImage} />
                    </div>
                </div>
                <div className={styles.textContent}>
                    <TextReveal as="h2" className={`heading-large ${styles.mainNameHeading}`} delay={0.1}>
                        I'm Shri Vikram P,
                    </TextReveal>
                    <div className={styles.description}>
                        <TextReveal as="p" className="text-body mb-medium" delay={0.2}>
                            known as VikramVKR, is a financial architect with a strong background in investment banking and strategic advisory. He works closely with founders, family businesses, and early-stage ventures to build structured, financially resilient organizations. Currently, he continues to advise business leaders, boards, and stakeholders- supporting responsible growth, improved financial governance, and inclusive economic development.
                        </TextReveal>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default About;