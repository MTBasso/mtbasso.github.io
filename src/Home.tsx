import { useEffect } from 'react';
import { PI_QUOTE, type Copy, type Project } from './content';
import { Text } from './Text';

function Links({ p, t }: { p: Project; t: Copy }) {
  return (
    <div className="links">
      {p.live && (
        <a href={p.live.url}>
          {t.labels[p.live.label]} ↗
        </a>
      )}
      <a href={p.code}>{t.labels.code} ↗</a>
      {p.hasCase && <a href={`#/case/${p.id}`}>{t.labels.read} →</a>}
    </div>
  );
}

function Visual({ p }: { p: Project }) {
  if (p.kind === 'quote') {
    return (
      <figure className="win quote">
        <blockquote>“{PI_QUOTE}”</blockquote>
        <figcaption>pi-setup README</figcaption>
      </figure>
    );
  }
  if (p.kind === 'phones') {
    return (
      <div className="phones">
        {p.shots.map((s) => (
          <img key={s.src} src={s.src} width={s.w} height={s.h} alt={s.alt} loading="lazy" />
        ))}
      </div>
    );
  }
  const s = p.shots[0];
  return (
    <figure className="win">
      <div className="bar" aria-hidden="true">
        {p.live?.url.replace('https://', '')}
      </div>
      <img src={s.src} width={s.w} height={s.h} alt={s.alt} loading="lazy" />
    </figure>
  );
}

export function Home({ t, scrollTo }: { t: Copy; scrollTo?: 'work' | 'else' | 'contact' }) {
  useEffect(() => {
    if (scrollTo) document.getElementById(scrollTo)?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [scrollTo]);

  return (
    <main>
      <div className="wrap intro">
        <h1>{t.h1}</h1>
        <p>{t.intro}</p>
      </div>
      <div id="work">
        {t.projects.map((p, i) => (
          <section
            key={p.id}
            className="room"
            style={{ '--a': p.theme.a, '--tint': p.theme.tint } as React.CSSProperties}
            aria-labelledby={`h-${p.id}`}
          >
            <div className="wrap grid">
              <div>
                <p className="idx">
                  {String(i + 1).padStart(2, '0')} / {p.tag}
                </p>
                <h2 id={`h-${p.id}`}>{p.name}</h2>
                <p>{p.blurb}</p>
                <p className="stack">{p.stack}</p>
                <ul className="chips">
                  {p.facts.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <Links p={p} t={t} />
              </div>
              <Visual p={p} />
            </div>
          </section>
        ))}
      </div>
      <div id="else" className="wrap more">
        <div>
          <h2>{t.prodH}</h2>
          <p>{t.prod}</p>
        </div>
        <div>
          <h2>{t.ossH}</h2>
          <p>
            {t.oss.before}
            <a href={t.oss.url}>{t.oss.link}</a>
            {t.oss.after}
          </p>
          <h2 className="second">{t.stackH}</h2>
          <p>
            <Text>{t.stack}</Text>
          </p>
        </div>
      </div>
    </main>
  );
}
