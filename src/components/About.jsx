import Photo from './Photo.jsx';
import { Heading, Reveal } from './Reveal.jsx';
import { personal } from '../config/personal.js';
import { toolGroups } from '../data/tools.js';

const Chips = ({ items }) => (
  <ul className="chips">{items.map((s) => <li key={s}>{s}</li>)}</ul>
);

export default function About() {
  const software = toolGroups.flatMap((g) => g.tools.map((t) => t.name));
  return (
    <section id="about" className="section">
      <div className="wrap about-grid">
        <Photo />
        <div>
          <Heading eyebrow="About me" title="The person behind the frames." />
          <Reveal><p className="lead">{personal.aboutIntro}</p></Reveal>
          <Reveal><blockquote>{personal.philosophy}</blockquote></Reveal>
          <Reveal><h3>Skills</h3><Chips items={personal.skills} /></Reveal>
          <Reveal><h3>Interests</h3><Chips items={personal.interests} /></Reveal>
          <Reveal><h3>Software</h3><Chips items={software} /></Reveal>
        </div>
      </div>
    </section>
  );
}
