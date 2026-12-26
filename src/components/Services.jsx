import { Heading, Reveal } from './Reveal.jsx';
import { services } from '../data/services.js';

// Moves the blue spotlight to follow the mouse.
const spotlight = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`);
};

export default function Services() {
  return (
    <section id="services" className="section alt">
      <div className="wrap">
        <Heading eyebrow="Services" title="What I can make for you." />
        <div className="grid three">
          {services.map(({ title, text, icon: Icon }, i) => (
            <Reveal key={title} delay={(i % 3) * 0.08}>
              <article className="card service" onMouseMove={spotlight}>
                <span className="num">{String(i + 1).padStart(2, '0')}</span>
                <Icon size={30} strokeWidth={1.5} aria-hidden="true" />
                <h3>{title}</h3>
                <p className="muted">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
