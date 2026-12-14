import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { content } from '../content.js';
import NavBar from './NavBar.jsx';
import Footer from './Footer.jsx';

export default function Layout({ lang }) {
  const t = content[lang];
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
    document.title = t.siteName;
  }, [t]);

  // Scroll to #section after navigation, or to the top on a new page.
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  const ctx = { lang, t };
  console.log(ctx);
  return (
    <>
      <NavBar {...ctx} />
      <main>
        <Outlet context={ctx} />
      </main>
      <Footer {...ctx} />
    </>
  );
}
