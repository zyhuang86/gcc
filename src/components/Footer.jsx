import { church } from '../content.js';
import NavLinks from './NavLinks.jsx';

export default function Footer(props) {
  return (
    <>
      <div className="banner" aria-hidden="true" />
      <footer className="footer">
        <div className="container">
          <NavLinks {...props} className="footer-links" />
          <p className="copyright">{church.copyright}</p>
        </div>
      </footer>
    </>
  );
}
