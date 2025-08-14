import React from 'react';
import TextReveal from '../shared/TextReveal';
import styles from './Services.module.css';

const Services = () => {
    const services = [
        {
            number: '01',
            title: 'From Informal to Institutional',
            description: 'Many businesses start without formal systems. I help you create governance structures, reporting systems, and leadership roles that turn your business into a professionally managed, investor-ready organization.',
            features: []
        },
        {
            number: '02',
            title: 'Closing the Investor Confidence Gap',
            description: 'Sometimes investors hesitate because they don\'t see enough clarity. I prepare your financials, structure, and pitch so they have every reason to invest.',
            features: []
        },
        {
            number: '03',
            title: 'Scaling Without Chaos',
            description: 'Rapid growth can break a business if systems aren\'t ready. I create frameworks that allow you to expand without losing operational control or profitability.',
            features: []
        },
        {
            number: '04',
            title: 'Reducing Risk & Protecting Reputation',
            description: 'Good governance isn\'t just about compliance — it\'s about safeguarding your brand and leadership credibility. I design processes that prevent costly mistakes and build long-term trust.',
            features: []
        }
    ];

    return (
        <section id="services" className={`section ${styles.servicesSection}`}>
            <div className={styles.content}>
                <div className={styles.header}>
                    <TextReveal as="h2" className="heading-large">
                        What I Solve
                    </TextReveal>
                    <div className={styles.skillsList}>
                        <TextReveal as="div" className={styles.skill} delay={0.2}>
                            <span className={styles.skillNumber}>01</span>
                            <div>
                                <h4 className="heading-sub">Founders</h4>
                                <p>Turning passion projects into professionally managed companies</p>
                            </div>
                        </TextReveal>
                        <TextReveal as="div" className={styles.skill} delay={0.3}>
                            <span className={styles.skillNumber}>02</span>
                            <div>
                                <h4 className="heading-sub">Family Businesses</h4>
                                <p>Transitioning into modern governance structures</p>
                            </div>
                        </TextReveal>
                        <TextReveal as="div" className={styles.skill} delay={0.4}>
                            <span className={styles.skillNumber}>03</span>
                            <div>
                                <h4 className="heading-sub">First-generation Entrepreneurs</h4>
                                <p>Seeking mentorship to navigate growth</p>
                            </div>
                        </TextReveal>
                        <TextReveal as="div" className={styles.skill} delay={0.5}>
                            <span className={styles.skillNumber}>04</span>
                            <div>
                                <h4 className="heading-sub">Early-stage Ventures</h4>
                                <p>Preparing for investor funding and expansion</p>
                            </div>
                        </TextReveal>
                        <TextReveal as="div" className={styles.skill} delay={0.6}>
                            <span className={styles.skillNumber}>05</span>
                            <div>
                                <h4 className="heading-sub">Boards</h4>
                                <p>Needing strategic counsel for high-stakes decisions</p>
                            </div>
                        </TextReveal>
                    </div>
                </div>
                
                <div className={styles.servicesList}>
                    {services.map((service, index) => (
                        <TextReveal 
                            key={index}
                            as="div" 
                            className={styles.serviceItem}
                            delay={index * 0.1}
                        >
                            <div className={styles.serviceHeader}>
                                <span className={styles.serviceNumber}>{service.number}</span>
                                <h3 className={`heading-sub ${styles.serviceTitle}`}>{service.title}</h3>
                            </div>
                            <p className={styles.serviceDescription}>{service.description}</p>
                            <ul className={styles.serviceFeatures}>
                                {service.features.map((feature, idx) => (
                                    <li key={idx} className={styles.feature}>
                                        <span className={styles.featureDot}></span>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </TextReveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;