import { useState } from 'react';
import { Link } from 'react-router-dom';
import NavLinks from './NavLinks.jsx';

export default function NavBar(props) {
  const [open, setOpen] = useState(false);
  const { t, base } = props;

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link className="navbar-brand" to={base} onClick={() => setOpen(false)}>
          {t.siteName}
        </Link>
        <button
          type="button"
          className="navbar-toggle"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
        <NavLinks
          {...props}
          className={`navbar-links${open ? ' open' : ''}`}
          onNavigate={() => setOpen(false)}
        />
      </div>
    </nav>
  );
}
