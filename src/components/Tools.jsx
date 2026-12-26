import { Heading, Reveal } from './Reveal.jsx';
import { toolGroups } from '../data/tools.js';
import { asset } from '../utils.js';

export default function Tools() {
  return (
    <section id="tools" className="section alt">
      <div className="wrap">
        <Heading eyebrow="Software and tools" title="TOOLS THAT POWER MY CREATIVITY." />
        <div className="grid three">
          {toolGroups.map(({ group, tools }, i) => (
            <Reveal key={group} delay={(i % 3) * 0.08}>
              <article className="card tool-group">
                <h3>{group}</h3>
                <ul>
                  {tools.map((t) => (
                    <li key={t.name} style={{ '--c': t.color }}>
                      <span className="mark" aria-hidden="true">
                        {t.logo ? <img src={asset(t.logo)} alt="" loading="lazy" /> : t.mark}
                      </span>
                      <span>{t.name}</span>
                      {t.level && <small>{t.level}</small>}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
