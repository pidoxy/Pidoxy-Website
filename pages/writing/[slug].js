import Head from "next/head";
import Link from "next/link";
import Layout from "../../components/Layout";
import Meta from "../../components/Meta";
import { SmartLink } from "../../components/ui";
import { Toc, innerStyles as s } from "../../components/inner";
import { profile } from "../../data/profile";
import { personId } from "../../data/seo";
import { articleFonts } from "../../lib/articleFonts";
import { longDate } from "../../lib/formatDate";
import { getArticle, listArticles } from "../../lib/writing";
import w from "../../styles/Writing.module.css";

export function getStaticPaths() {
  return { paths: listArticles().filter((a) => !a.page).map(({ slug }) => ({ params: { slug } })), fallback: false };
}

export async function getStaticProps({ params }) {
  const all = listArticles();
  const i = all.findIndex((a) => a.slug === params.slug);
  const pick = (a) => (a ? { slug: a.slug, title: a.title } : null);
  return { props: { article: await getArticle(params.slug), newer: pick(all[i - 1]), older: pick(all[i + 1]) } };
}

export default function Article({ article: a, newer, older }) {
  const url = `${profile.siteUrl}/writing/${a.slug}`;
  return (
    <Layout progress>
      <Meta title={a.fullTitle} description={a.description} path={`/writing/${a.slug}`} ogType="article" kicker={`Writing · ${a.minutes} min read`} noindex={a.draft} />
      <Head>
        <meta property="article:published_time" content={a.date} />
        {a.updated ? <meta property="article:modified_time" content={a.updated} /> : null}
        <link rel="alternate" type="application/rss+xml" title="Emmanuel Idoko: Writing" href="/rss.xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BlogPosting",
              headline: a.fullTitle,
              description: a.description,
              datePublished: a.date,
              dateModified: a.updated || a.date,
              url,
              mainEntityOfPage: url,
              image: `${profile.siteUrl}/api/og?${new URLSearchParams({ title: a.title, kicker: "Writing" })}`,
              author: { "@type": "Person", "@id": personId, name: profile.name, url: profile.siteUrl },
            }),
          }}
        />
      </Head>

      <div className={`${articleFonts} ${w.type}`}>
        <article className={w.article}>
          <header className={`container ${w.head}`}>
            <Link href="/writing" className={`mono ${s.back}`}>
              ← Writing
            </Link>
            <h1 className={w.title}>{a.title}</h1>
            <p className={w.dek}>{a.dek}</p>
            <p className={`mono ${w.byline}`}>
              {a.draft ? <span className={w.draft}>Draft · only on your computer</span> : null}
              <time dateTime={a.date}>{longDate(a.date)}</time>
              <span>{a.minutes} min read</span>
              {a.updated ? <span>Updated {longDate(a.updated)}</span> : null}
              {a.original ? (
                <a href={a.original.url} target="_blank" rel="noopener noreferrer">
                  First published on {a.original.name} ↗
                </a>
              ) : null}
            </p>
          </header>

          <div className={`container ${w.layout}`}>
            <div className={w.contents}>{a.toc.length > 1 ? <Toc items={a.toc} /> : null}</div>
            <div className={w.prose} dangerouslySetInnerHTML={{ __html: a.html }} />
          </div>

          {a.related ? (
            <aside className={`container ${w.layout}`} aria-label="Related work">
              <SmartLink href={a.related.href} className={w.related}>
                <span className="eyebrow">{a.related.label}</span>
                <span className={w.relatedTitle}>{a.related.title}</span>
                {a.related.note ? <span className={w.relatedNote}>{a.related.note}</span> : null}
              </SmartLink>
            </aside>
          ) : null}
        </article>

        {newer || older ? (
          <nav className="container" aria-label="More writing">
            <div className={s.prevNext}>
              {older ? (
                <Link href={`/writing/${older.slug}`}>
                  <span className="mono" style={{ color: "var(--secondary)" }}>
                    ← Earlier
                  </span>
                  <span className={s.prevNextTitle}>{older.title}</span>
                </Link>
              ) : (
                <span />
              )}
              {newer ? (
                <Link href={`/writing/${newer.slug}`}>
                  <span className="mono" style={{ color: "var(--secondary)" }}>
                    Later →
                  </span>
                  <span className={s.prevNextTitle}>{newer.title}</span>
                </Link>
              ) : (
                <span />
              )}
            </div>
          </nav>
        ) : null}
      </div>
    </Layout>
  );
}
