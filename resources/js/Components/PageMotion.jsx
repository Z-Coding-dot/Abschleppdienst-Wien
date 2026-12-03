import { motion, useReducedMotion } from 'framer-motion';

export function PageMotion({ children, className = '' }) {
    const reduceMotion = useReducedMotion();
    return (
        <motion.div
            className={className}
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.35, ease: 'easeOut' }}
        >{children}</motion.div>
    );
}

export function SectionHeading({ eyebrow, title, children, light = false }) {
    return (
        <div className={`section-heading${light ? ' section-heading-light' : ''}`}>
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h2>{title}</h2>
            {children && <div className="section-heading-copy">{children}</div>}
        </div>
    );
}

export function PageIntro({ eyebrow, title, text }) {
    return (
        <section className="page-intro page-width">
            <p className="eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
            <p className="page-intro-copy">{text}</p>
        </section>
    );
}
