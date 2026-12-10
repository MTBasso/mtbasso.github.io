import { useEffect } from 'react';
import type { Copy } from './content';
import { Text } from './Text';

export function Case({ t, id }: { t: Copy; id: string }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);
  const c = t.cases[id];
  const p = t.projects.find((x) => x.id === id);
  if (!c || !p) return <NotFound t={t} />;
  const shots = c.shotIds.map((sid) => p.shots.find((s) => s.src.endsWith(`/${sid}.webp`))!);

  return (
    <main
      className="case"
      style={{ '--a': p.theme.a, '--tint': p.theme.tint } as React.CSSProperties}
    >
      <div className="casehead">
        <div className="wrap">
          <p className="kick">{c.kicker}</p>
          <h1>{c.title}</h1>
          <p className="dek">{c.dek}</p>
        </div>
      </div>
      <article className="casebody">
        {p.kind === 'phones' ? (
          <div className="phones">
            {shots.map((s) => (
              <img key={s.src} src={s.src} width={s.w} height={s.h} alt={s.alt} />
            ))}
          </div>
        ) : (
          shots.map((s) => (
            <figure className="win" key={s.src}>
              <div className="bar" aria-hidden="true">
                {p.live?.url.replace('https://', '')}
              </div>
              <img src={s.src} width={s.w} height={s.h} alt={s.alt} />
            </figure>
          ))
        )}
        {c.sections.map((s, i) => (
          <section key={s.h}>
            <h2>{s.h}</h2>
            <p>
              <Text>{s.p}</Text>
            </p>
            {c.code && c.codeAfter === i && <pre>{c.code}</pre>}
          </section>
        ))}
        <blockquote>
          {c.quote.text}
          <cite>{c.quote.cite}</cite>
        </blockquote>
        {c.second && (
          <section>
            <h2>{c.second.h}</h2>
            <p>{c.second.p}</p>
          </section>
        )}
        <dl className="facts">
          {c.facts.map((f) => (
            <div key={f.k}>
              <dt>{f.k}</dt>
              <dd>{f.v}</dd>
            </div>
          ))}
        </dl>
        <p className="links">
          {p.live && <a href={p.live.url}>{t.labels[p.live.label]} ↗</a>}
          <a href={p.code}>{t.labels.code} ↗</a>
          <a href="#/work">← {t.labels.back}</a>
        </p>
      </article>
    </main>
  );
}

export function NotFound({ t }: { t: Copy }) {
  return (
    <main className="wrap intro">
      <h1>404</h1>
      <p>{t.notFound}</p>
      <p className="links">
        <a href="#/">← {t.labels.back}</a>
      </p>
    </main>
  );
}
