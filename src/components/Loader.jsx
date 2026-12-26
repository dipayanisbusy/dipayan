import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { personal } from '../config/personal.js';

export default function Loader() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 1000);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div className="loader" aria-hidden="true" exit={{ y: '-100%' }} transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}>
          <motion.span initial={{ opacity: 0, letterSpacing: '0.6em' }} animate={{ opacity: 1, letterSpacing: '0.2em' }} transition={{ duration: 0.8 }}>
            {personal.brand}
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
