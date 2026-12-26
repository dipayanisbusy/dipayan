import { ExternalLink, FolderOpen } from 'lucide-react';
import { Reveal } from './Reveal.jsx';
import { social } from '../config/social.js';

export default function ClientPortal() {
  return (
    <section id="portal" className="section">
      <Reveal className="wrap">
        <div className="portal">
          <FolderOpen size={44} strokeWidth={1.3} aria-hidden="true" />
          <p className="eyebrow">CLIENT PORTAL</p>
          <h2>YOUR PROJECT SPACE.</h2>
          <p className="muted lead">Access shared project files, creative materials and portfolio resources in one place.</p>
          <a className="btn primary" href={social.clientPortal} target="_blank" rel="noopener noreferrer">
            ACCESS CLIENT PORTAL <ExternalLink size={18} aria-hidden="true" />
          </a>
          <p className="note">Opens a shared Google Drive folder in a new tab.</p>
        </div>
      </Reveal>
    </section>
  );
}
