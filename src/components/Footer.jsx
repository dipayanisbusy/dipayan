import { ArrowUp } from 'lucide-react';
import Logo from './Logo.jsx';
import { personal } from '../config/personal.js';
import { social } from '../config/social.js';
import { navLinks } from '../utils.js';

export default function Footer() {
  const ext = { target: '_blank', rel: 'noopener noreferrer' };
  return (
    <footer className="footer">
      <div className="wrap">
        <Logo />
        <nav aria-label="Footer">
          {navLinks.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <div className="footer-links">
          <a href={social.instagram} {...ext}>Instagram</a>
          <a href={`mailto:${social.email}`}>Email</a>
          <a href={social.clientPortal} {...ext}>Client Portal ↗</a>
        </div>
        <div className="footer-base">
          <p>© {new Date().getFullYear()} {personal.fullName}. All rights reserved.</p>
          <a className="btn small" href="#top">Back to top <ArrowUp size={16} /></a>
        </div>
      </div>
    </footer>
  );
}
