import { personal } from '../config/personal.js';

export default function Logo() {
  return (
    <a className="logo" href="#top" aria-label={`${personal.brand}, back to top`}>
      {personal.brand}<span aria-hidden="true">.</span>
    </a>
  );
}
