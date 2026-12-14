import { content } from '../content.js';

export const LANG_BASE_PATHS = {
  zhCn: '',
  zhTw: '/zhTw',
  en: '/en',
};

// Nav entries shared by the top bar and the footer.
export function navItems(lang) {
  const t = content[lang];
  const langPrefix = LANG_BASE_PATHS[lang] ?? '';
  const homePath = langPrefix || '/';
  const section = (id) => ({ to: `${homePath}#${id}`, id });

  const items = [
    { label: t.nav.home, to: homePath },
    ...(t.event?.show ? [{ label: t.nav.events, isNew: true, ...section('events') }] : []),
    { label: t.nav.about, ...section('about') },
    { label: t.nav.worship, ...section('worship') },
    { label: t.nav.contact, ...section('contact') },
    { label: t.nav.donation, ...section('donation') },
    { label: t.nav.media, to: `${langPrefix}/media` },
    { label: t.nav.links, ...section('links') },
  ];
  return items;
}

// Same page in the target language.
export function otherLangPath(targetLang, pathname, hash) {
  const onMedia = pathname.endsWith('/media');
  const base = LANG_BASE_PATHS[targetLang] ?? '';
  const target = onMedia ? `${base}/media` : base || '/';

  return target + (hash || '');
}
