import { motion } from 'framer-motion';
import { ArrowDownRight, MessageCircle } from 'lucide-react';
import Photo from './Photo.jsx';
import { personal } from '../config/personal.js';

const rise = (delay) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero() {
  return (
    <section id="top" className="hero">
      {/* Animated background: pure CSS, so it stays fast */}
      <div className="backdrop" aria-hidden="true"><i /><i /><b /></div>

      <div className="wrap hero-grid">
        <div>
          <motion.p className={`status ${personal.available ? '' : 'busy'}`} {...rise(0.9)}>
            <span /> {personal.available ? personal.availableText : personal.busyText}
          </motion.p>
          <motion.h1 {...rise(1)}>{personal.heroHeading}</motion.h1>
          <motion.p className="tagline" {...rise(1.15)}>{personal.heroTagline}</motion.p>
          <motion.p className="muted lead" {...rise(1.25)}>{personal.heroIntro}</motion.p>
          <motion.div className="actions" {...rise(1.35)}>
            <a className="btn primary" href="#work">EXPLORE MY WORK <ArrowDownRight size={18} /></a>
            <a className="btn" href="#contact">LET'S TALK <MessageCircle size={18} /></a>
          </motion.div>
        </div>
        <div className="hero-photo">
          <Photo eager />
          <p className="caption">{personal.profession}</p>
        </div>
      </div>
    </section>
  );
}
