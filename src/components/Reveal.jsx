import { motion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1];

// Fades content up when it scrolls into view.
export function Reveal({ children, delay = 0, className }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

// Section heading with a word-by-word text reveal.
export function Heading({ eyebrow, title }) {
  return (
    <motion.header className="heading" initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ staggerChildren: 0.07 }}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 aria-label={title}>
        {title.split(' ').map((word, i) => (
          <span className="mask" key={i} aria-hidden="true">
            <motion.span variants={{ hidden: { y: '110%' }, show: { y: 0 } }} transition={{ duration: 0.7, ease }}>
              {word}&nbsp;
            </motion.span>
          </span>
        ))}
      </h2>
    </motion.header>
  );
}
