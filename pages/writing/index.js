import Head from "next/head";
import Link from "next/link";
import Layout from "../../components/Layout";
import Meta from "../../components/Meta";
import { uiStyles as ui } from "../../components/ui";
import { innerStyles as s } from "../../components/inner";
import { profile } from "../../data/profile";
import { personId } from "../../data/seo";
import { articleFonts } from "../../lib/articleFonts";
import { longDate, shortDate } from "../../lib/formatDate";
import { listArticles } from "../../lib/writing";
import w from "../../styles/Writing.module.css";

export function getStaticProps() {
  const articles = listArticles();
  return articles.length ? { props: { articles } } : { notFound: true };
}

const Draft = () => <span className={w.draft}>Draft</span>;

export default function Writing({ articles }) {
  const [lead, ...rest] = articles;
  return (
    <Layout>
      <Meta
        title="Writing"
        description="Essays by Emmanuel Idoko on how intelligent systems work, where they break, and what it takes to build ones people can depend on."
        path="/writing"
        cardTitle="Essays on how intelligent systems work, and where they break."
      />
      <Head>
        <link rel="alternate" type="application/rss+xml" title="Emmanuel Idoko: Writing" href="/rss.xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Blog",
              name: "Emmanuel Idoko: Writing",
              url: `${profile.siteUrl}/writing`,
              author: { "@id": personId },
              blogPost: articles.map((a) => ({ "@type": "BlogPosting", headline: a.fullTitle, datePublished: a.date, url: `${profile.siteUrl}/writing/${a.slug}` })),
            }),
          }}
        />
      </Head>

      <div className={`${articleFonts} ${w.type}`}>
        <header className={`container ${w.indexHead}`}>
          <h1 className="eyebrow">Writing</h1>
          <p className={w.indexNote}>
            Essays on how intelligent systems work, and where they break. <a href="/rss.xml">Follow by RSS</a>
          </p>
        </header>

        <article className={`container ${w.lead}`}>
          <Link href={`/writing/${lead.slug}`} className={w.leadLink}>
            <h2 className={w.leadTitle}>{lead.title}</h2>
            <p className={w.leadDek}>{lead.dek}</p>
          </Link>
          <p className={`mono ${w.byline}`}>
            {lead.draft ? <Draft /> : null}
            <time dateTime={lead.date}>{longDate(lead.date)}</time>
            <span>{lead.minutes} min read</span>
            {lead.topic ? <span>{lead.topic}</span> : null}
          </p>
        </article>

        {rest.length ? (
          <section className={`container ${s.section}`} aria-labelledby="earlier">
            <h2 id="earlier" className={ui.headingM}>
              Earlier
            </h2>
            <ol className={w.list}>
              {rest.map((a) => (
                <li key={a.slug}>
                  <Link href={`/writing/${a.slug}`} className={w.row}>
                    <time dateTime={a.date} className={`mono ${w.rowDate}`}>
                      {shortDate(a.date)}
                    </time>
                    <span className={w.rowText}>
                      <span className={w.rowTitle}>{a.title}</span>
                      <span className={w.rowDek}>{a.dek}</span>
                    </span>
                    <span className={`mono ${w.rowTime}`}>
                      {a.draft ? <Draft /> : null}
                      {a.minutes} min
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        ) : null}
      </div>
    </Layout>
  );
}
