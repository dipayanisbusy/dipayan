import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Heading } from './Reveal.jsx';
import ProjectModal from './ProjectModal.jsx';
import { categories, projects } from '../data/projects.js';
import { asset } from '../utils.js';

export default function Work() {
  const [filter, setFilter] = useState('All');
  const [active, setActive] = useState(null);
  const shown = projects.filter((p) => filter === 'All' || p.category === filter);

  return (
    <section id="work" className="section">
      <div className="wrap">
        <Heading eyebrow="My work" title="Selected projects." />
        <div className="filters" role="group" aria-label="Filter projects by category">
          {['All', ...categories].map((c) => (
            <button key={c} className={filter === c ? 'on' : ''} aria-pressed={filter === c} onClick={() => setFilter(c)}>{c}</button>
          ))}
        </div>

        <motion.div layout className="grid three">
          <AnimatePresence mode="popLayout">
            {shown.map((p) => (
              <motion.article layout key={p.title} className="card project"
                initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} whileHover={{ y: -8 }}>
                <div className="thumb">
                  <img src={asset(p.image)} alt="" loading="lazy" width="1600" height="1000" />
                  {p.isPlaceholder && <span className="badge">Placeholder</span>}
                </div>
                <div className="body">
                  <p className="eyebrow">{p.category}</p>
                  <h3>{p.title}</h3>
                  <p className="muted">{p.description}</p>
                  <ul className="chips">{p.software.map((s) => <li key={s}>{s}</li>)}</ul>
                  <button className="btn small" onClick={() => setActive(p)}>View Project <ArrowUpRight size={16} /></button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
        {shown.length === 0 && <p className="muted">No projects in this category yet.</p>}
      </div>
      {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
    </section>
  );
}
