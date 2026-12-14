import { Link, useLocation } from 'react-router-dom';
import { navItems, otherLangPath } from './navItems.js';

const LANGUAGES = [
  { code: 'zhCn', labelKey: 'switchZhCn' },
  { code: 'zhTw', labelKey: 'switchZhTw' },
  { code: 'en', labelKey: 'switchEn' },
];

export default function NavLinks({ lang, base, t, onNavigate, className }) {
  const location = useLocation();

  const handleClick = (item) => {
    onNavigate?.();
    // Clicking the same #section link twice should still scroll there.
    if (item.id && location.pathname === base && location.hash === `#${item.id}`) {
      document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
    }
    if (!item.id && location.pathname === item.to) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const otherLanguages = LANGUAGES.filter((l) => l.code !== lang);

  return (
    <ul className={className}>
      {navItems(lang, base).map((item) => (
        <li key={item.to}>
          <Link to={item.to} onClick={() => handleClick(item)}>
            {item.label}
            {item.isNew && <sup className="new-badge">{t.event.badge}</sup>}
          </Link>
        </li>
      ))}
      {otherLanguages.map(({ code, labelKey }) => (
        <li key={code}>
          <Link
            to={otherLangPath(code, location.pathname, location.hash)}
            onClick={onNavigate}
          >
            {t.nav[labelKey]}
          </Link>
        </li>
      ))}
    </ul>
  );
}
