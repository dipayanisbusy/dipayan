import { useEffect, useRef } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { asset, youtubeEmbed } from '../utils.js';

// Native <dialog>: handles keyboard focus and the Escape key for us.
export default function ProjectModal({ project: p, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current.open) ref.current.showModal();
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const yt = p.youtube ? youtubeEmbed(p.youtube) : null;
  // If a YouTube link can't be embedded, still offer it as a normal link.
  const link = p.link || (!yt && p.youtube) || '';

  return (
    <dialog ref={ref} className="modal" onClose={onClose} aria-labelledby="modal-title"
      onClick={(e) => e.target === ref.current && ref.current.close()}>
      <button className="close" onClick={() => ref.current.close()} aria-label="Close project"><X /></button>
      {yt ? (
        <iframe src={yt} title={p.title} allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
      ) : p.video ? (
        <video src={asset(p.video)} poster={asset(p.image)} controls playsInline />
      ) : (
        <img src={asset(p.image)} alt={p.title} />
      )}
      <div className="body">
        <p className="eyebrow">{p.category}</p>
        <h3 id="modal-title">{p.title}</h3>
        <p className="muted">{p.description}</p>
        <p className="muted">Software: {p.software.join(', ')}</p>
        {link && <a className="btn small" href={link} target="_blank" rel="noopener noreferrer">Open full project <ExternalLink size={16} /></a>}
      </div>
    </dialog>
  );
}
