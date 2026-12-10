import { useEffect, useState } from 'react';
import { Case, NotFound } from './Case';
import { Footer, Header } from './Chrome';
import { copy, type Lang } from './content';
import { Home } from './Home';
import { initialLang, saveLang } from './i18n';
import { parseRoute } from './route';

export function App() {
  const [lang, setLangState] = useState<Lang>(initialLang);
  const [route, setRoute] = useState(() => parseRoute(location.hash));
  const t = copy[lang];

  useEffect(() => {
    const onHash = () => setRoute(parseRoute(location.hash));
    addEventListener('hashchange', onHash);
    return () => removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
    document.title = t.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.description);
  }, [t]);

  const setLang = (l: Lang) => {
    saveLang(l);
    setLangState(l);
  };

  return (
    <>
      <Header t={t} lang={lang} setLang={setLang} />
      {route.page === 'home' && <Home t={t} scrollTo={route.scrollTo} />}
      {route.page === 'case' && <Case t={t} id={route.id} />}
      {route.page === 'missing' && <NotFound t={t} />}
      <Footer t={t} />
    </>
  );
}
