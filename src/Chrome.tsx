import { EMAIL, GITHUB, LINKEDIN, type Copy, type Lang } from './content';

export function Header({ t, lang, setLang }: { t: Copy; lang: Lang; setLang: (l: Lang) => void }) {
  return (
    <header className="wrap site-header">
      <a className="mark" href="#/">
        Matheus Basso
      </a>
      <nav aria-label="Main">
        <a href="#/work">{t.nav.work}</a>
        <a href="#/else">{t.nav.else}</a>
        <a href="#/contact">{t.nav.contact}</a>
        <span className="lang" role="group" aria-label="Language">
          {(['en', 'pt'] as const).map((l) => (
            <button key={l} type="button" aria-pressed={lang === l} lang={l} onClick={() => setLang(l)}>
              {l === 'en' ? 'EN' : 'PT'}
            </button>
          ))}
        </span>
      </nav>
    </header>
  );
}

export function Footer({ t }: { t: Copy }) {
  return (
    <footer id="contact" className="wrap site-footer">
      <p className="big">{t.contactBig}</p>
      <ul>
        <li>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </li>
        <li>
          <a href={GITHUB}>GitHub</a>
        </li>
        <li>
          <a href={LINKEDIN}>LinkedIn</a>
        </li>
        <li>{t.place}</li>
      </ul>
    </footer>
  );
}
