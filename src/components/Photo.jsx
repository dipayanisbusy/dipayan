import { motion } from 'framer-motion';
import { personal } from '../config/personal.js';
import { asset } from '../utils.js';

// Your photo, shown unaltered apart from framing, with a curtain reveal.
export default function Photo({ eager = false }) {
  const fallback = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = asset('assets/images/profile-placeholder.svg');
  };
  return (
    <motion.figure className="photo" initial="hidden" whileInView="show" viewport={{ once: true }}>
      <img src={asset(personal.photo)} onError={fallback} alt={`Portrait of ${personal.fullName}`}
        width="800" height="1000" loading={eager ? 'eager' : 'lazy'} />
      <motion.span className="curtain" aria-hidden="true"
        variants={{ hidden: { scaleY: 1 }, show: { scaleY: 0 } }}
        transition={{ duration: 1.1, delay: eager ? 1.1 : 0.1, ease: [0.76, 0, 0.24, 1] }} />
    </motion.figure>
  );
}
