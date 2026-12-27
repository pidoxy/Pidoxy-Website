import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import Layout from "../../components/Layout";
import Meta from "../../components/Meta";
import { profile } from "../../data/profile";
import { personId } from "../../data/seo";
import { articleFonts } from "../../lib/articleFonts";
import { listArticles } from "../../lib/writing";
import portrait from "../../public/images/writing/2026/portrait.jpg";
import lectureHall from "../../public/images/writing/2026/lecture-hall.jpg";
import whiteboard from "../../public/images/writing/2026/whiteboard.jpg";
import accesslearn from "../../public/images/writing/2026/accesslearn.jpg";
import nhef from "../../public/images/writing/2026/nhef.jpg";
import acvss from "../../public/images/writing/2026/acvss.jpg";
import floodMapping from "../../public/images/writing/2026/flood-mapping.jpg";
import plane from "../../public/images/writing/2026/plane.jpg";
import mri from "../../public/images/writing/2026/mri.jpg";
import imagine from "../../public/images/writing/2026/imagine.jpg";
import nithub from "../../public/images/writing/2026/nithub.jpg";
import panel from "../../public/images/writing/2026/panel.jpg";
import sky from "../../public/images/writing/2026/sky.jpg";
import neurips from "../../public/images/writing/2026/neurips.jpg";
import y from "../../styles/Year2026.module.css";

// Title, summary and date live in content/writing/2026.md with every other
// article, so the index, sitemap and RSS feed pick this page up too.
export function getStaticProps() {
  const article = listArticles().find((a) => a.slug === "2026");
  return article ? { props: { article } } : { notFound: true };
}

function Photo({ src, alt, caption, sizes, className = "", imageClass = "" }) {
  return (
    <figure className={`${y.figure} ${className}`}>
      <Image src={src} alt={alt} sizes={sizes} quality={80} className={imageClass} />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

const HALF = "(max-width: 900px) 90vw, 600px";
const FULL = "(max-width: 1200px) 90vw, 1060px";

export default function Year2026({ article }) {
  const url = `${profile.siteUrl}/writing/2026`;
  const image = `${profile.siteUrl}/images/writing/2026/share.jpg`;
  return (
    <Layout progress overlay flushFooter>
      <Meta title={article.fullTitle} description={article.description} path="/writing/2026" ogType="article" image={image} noindex={article.draft} />
      <Head>
        <meta property="article:published_time" content={article.date} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BlogPosting",
              headline: article.fullTitle,
              description: article.description,
              datePublished: article.date,
              dateModified: article.updated || article.date,
              url,
              mainEntityOfPage: url,
              image,
              author: { "@type": "Person", "@id": personId, name: profile.name, url: profile.siteUrl },
            }),
          }}
        />
      </Head>

      <article className={`${articleFonts} ${y.page}`}>
        <header className={y.cover}>
          <h1 className={y.srOnly}>{article.fullTitle} by Emmanuel Idoko</h1>
          <div className={y.n1} aria-hidden="true">
            20
          </div>
          <div className={y.portrait}>
            <Image src={portrait} alt="Studio portrait of Emmanuel Idoko in a navy suit, hands clasped" sizes="(max-width: 900px) 100vw, 600px" quality={80} preload />
          </div>
          <div className={y.n2} aria-hidden="true">
            26
          </div>
          <p className={y.by}>Emmanuel Idoko</p>
          <p className={y.dek}>A year of classrooms, hackathons, research and very good company</p>
        </header>

        <section className={y.intro}>
          <p className={y.large}>
            I went back through my photos to write this. A third of them are from July, and most of the good ones have other people in them.
          </p>
          <p>
            So this is 2026 the way I want to remember it: the lecture halls, the hackathons, an MRI scanner with a mind of its own, and the
            people who were there. Some of it didn&rsquo;t go my way. I&rsquo;ve left that in, because it was part of how the year felt.
          </p>
        </section>

        <Photo
          src={lectureHall}
          alt="Emmanuel teaching a hall of students at the University of Lagos"
          caption="30 January, University of Lagos."
          sizes="100vw"
          className={y.bleed}
          imageClass={y.hall}
        />

        <section className={`${y.wrap} ${y.row} ${y.whiteboard}`}>
          <div className={y.copy}>
            <h2>It started at a whiteboard</h2>
            <p>
              On 30 January, I was in a lecture hall at the University of Lagos, trying to make &ldquo;Attention Is All You Need&rdquo; feel simple to students who were just getting into research.
            </p>
            <p>
              A rejection for a research internship arrived that afternoon. I was at the board when it came.
            </p>
            <p>
              If you want to know what 2026 was like, it was like that. A no in my inbox, and a room full of people waiting for the next line.
            </p>
          </div>
          <Photo
            src={whiteboard}
            alt="Emmanuel gesturing to a class in front of a whiteboard"
            caption="The same class. The shirt was a good decision."
            sizes={HALF}
          />
        </section>

        <section className={y.tint}>
          <div className={y.wrap}>
            <h2>Three good months</h2>
            <div className={y.months}>
              <div>
                <p className={y.month}>February</p>
                <h3>We came second.</h3>
                <p>
                  It was a global AI hackathon, Hack-Nation, and we had built something that reads messy records from 797 health facilities in Ghana and shows where care is missing. The result came up close to eleven at night. I photographed that screen many, many times.
                </p>
              </div>
              <div>
                <p className={y.month}>March</p>
                <h3>
                  <span className={y.keep}>Thirty-one</span> of us.
                </h3>
                <p>
                  That&rsquo;s how many the African Computer Vision Summer School chose, out of 312, with a full grant. On the last day of the month, our retinal imaging paper, <Link href="/research/vamae">VAMAE</Link>, was accepted too. &ldquo;Grateful to God for this milestone,&rdquo; I wrote. &ldquo;More work ahead.&rdquo;
                </p>
              </div>
              <div>
                <p className={y.month}>April</p>
                <h3>The idea was theirs.</h3>
                <p>
                  AccessLearn is a learning platform for students with disabilities. The team I mentored knew from their own lives what it had to be. I helped to shape it, and I built the application. We won 2nd prize.
                </p>
              </div>
            </div>
            <div className={`${y.row} ${y.accesslearn}`}>
              <Photo
                src={accesslearn}
                alt="Emmanuel in front of the conference banner, with the prize cheque behind him"
                caption="29 April, with the cheque behind me where it belongs."
                sizes={HALF}
              />
              <p className={y.aside}>AccessLearn is still one of the most meaningful things I have worked on.</p>
            </div>
          </div>
        </section>

        <section className={y.july}>
          <div className={`${y.wrap} ${y.row}`}>
            <h2 className={y.julyTitle}>July</h2>
            <div className={y.copy}>
              <p>
                I took about 3,300 photos and videos in July. You don&rsquo;t do that in a month you&rsquo;re waiting to get through.
              </p>
              <p>
                A few years ago, I watched a scholar from the Nigeria Higher Education Foundation share her story and thought, &ldquo;This is the kind of community I&rsquo;d love to be part of one day.&rdquo; I filed that thought away. This July I walked in as one of them, one of 110 from more than 1,800 people who had hoped for the same thing.
              </p>
              <p>
                On the last morning, I took a photo in a mirror and wrote on it, &ldquo;For every beginning, there is an end.&rdquo;
              </p>
            </div>
          </div>
          <div className={`${y.wrap} ${y.right}`}>
            <Photo
              src={nhef}
              alt="Emmanuel and five other NHEF Scholars on a rooftop in Lagos"
              caption="10 July, Lagos. Part of the NHEF Scholars Class of 2026."
              sizes="(max-width: 900px) 90vw, 780px"
            />
          </div>
          <div className={`${y.wrap} ${y.accra}`}>
            <p>
              Then Accra, for the summer school, at Google&rsquo;s AI Community Center. Ten days of lectures, and conversations that stretched late into the evening. The generosity was everywhere. People kept answering questions long after their sessions had ended. One of our lecturers later wrote about how curious and kind the group had been, and reading it made me smile, because that was exactly how it felt.
            </p>
            <p>
              One night I got to play Kwame Nkrumah&rsquo;s piano. I&rsquo;ll remember that for a long time.
            </p>
            <p>
              Three of us entered the hackathon as the Three Space Musketeers, with a serious question. If you sharpen a blurry satellite image, does it help anyone to map a flood, or do you only get a nicer picture? Done carefully, it helped. And at the poster session, I got to stand beside <Link href="/research/sharpxr">SharpXR</Link>, our earlier paper on children&rsquo;s chest X-rays, and talk people through it.
            </p>
          </div>
          <Photo
            src={acvss}
            alt="The full ACVSS 2026 group, about forty people, smiling together in Accra"
            caption="ACVSS 2026, Accra."
            sizes="100vw"
            className={y.bleed}
            imageClass={y.group}
          />
          <div className={`${y.wrap} ${y.row} ${y.pair}`}>
            <Photo
              src={floodMapping}
              alt="Emmanuel speaking into a microphone beside two teammates"
              caption="29 July, presenting our flood-mapping project. Photo shared by the ACVSS team."
              sizes={HALF}
            />
            <Photo
              src={plane}
              alt="The wing of a plane above the clouds"
              caption="30 July, Accra to Lagos. I flew home with new friends, mentors and research ideas."
              sizes="(max-width: 900px) 90vw, 380px"
              imageClass={y.tall}
            />
          </div>
        </section>

        <section className={y.dark}>
          <div className={`${y.wrap} ${y.row} ${y.mri}`}>
            <Photo
              src={mri}
              alt="A green low-field MRI scanner with a robotic arm reaching into its centre"
              caption="13 August. My caption that day was “It moved truly”."
              sizes={HALF}
              imageClass={y.tall}
            />
            <div className={y.copy}>
              <h2>It moved truly</h2>
              <p>In August, after six weeks of online classes, I helped to build an MRI scanner.</p>
              <p>
                The IMAGINE summer school exists because these machines are missing from the places that need them. For a week in Lagos, we put together a low-cost scanner, and a small robot to map its magnetic field.
              </p>
              <p>
                The hardware refused to talk to the software. The arm went where it liked. Then one afternoon, it went where we asked. I wrote &ldquo;It moved truly&rdquo; on the picture, and I still can&rsquo;t say it better.
              </p>
              <p>
                <Link href="/research/building-mri-capacity-in-nigeria">Our paper about it</Link> became a poster at a European MRI congress in Girona. I&rsquo;m very proud of that team.
              </p>
            </div>
          </div>
          <div className={`${y.wrap} ${y.team}`}>
            <Photo
              src={imagine}
              alt="Emmanuel and six IMAGINE participants posing in front of a whiteboard"
              caption="14 August, the IMAGINE team."
              sizes={FULL}
              imageClass={y.teamPhoto}
            />
          </div>
        </section>

        <section className={y.tint}>
          <div className={y.wrap}>
            <h2>At the front of the room</h2>
            <Photo
              src={nithub}
              alt="Emmanuel pointing at a slide titled The 6-Part Formula while teaching a class at NitHub"
              caption="25 September, NitHub AI Literacy Day, University of Lagos."
              sizes={FULL}
            />
            <div className={y.teaching}>
              <div>
                <p>I spent a lot of this year explaining things to people.</p>
                <p>In August, it was a panel on making AI accessible to everyone.</p>
                <Photo
                  src={panel}
                  alt="Emmanuel on camera during the online panel Designing Accessible AI for All"
                  caption="20 August, “Designing Accessible AI for All”, held online."
                  sizes={HALF}
                />
                <p className={y.afterPhoto}>
                  One room came looking for me. In June, an email arrived from The AI Colony Academy. I hadn&rsquo;t applied for anything. It said:
                </p>
                <p className={y.pull}>“I&rsquo;ve been following your work and was genuinely impressed by what you&rsquo;re building and sharing in the AI space.”</p>
                <p>
                  In a year of sending applications out, somebody had been reading along and thought of me. That was a beautiful one for me. A week later we spoke, and I went on to teach AI for Software Engineering to their first cohort.
                </p>
              </div>
              <div>
                <p>
                  In September, it was the beginner track at NitHub. I wanted AI to feel approachable, and I wanted to be honest that it gets things wrong.
                </p>
                <p>
                  Most weeks, it was my students at AI Colony Academy, or the AI and machine learning track I lead at the Consulting Club of Lagos.
                </p>
                <p>
                  And in October, it was the stage at SysConf, with a talk that had vultures in it. In the 1930s, gas crews in California learned to look for leaks where the turkey vultures were circling, because the birds could smell what had been added to the gas. I first heard that story in a lecture in Accra, and it said what I had come to say:
                </p>
                <p className={y.pull}>More senses reveal more of the world. Reliable judgement decides what to trust.</p>
                <p className={y.watch}>
                  <a href="https://www.youtube.com/watch?v=vGY4IhW2r04" target="_blank" rel="noopener noreferrer">
                    Watch the talk on YouTube
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className={y.question}>
          <div className={`${y.wrap} ${y.row}`}>
            <h2>The question that stayed</h2>
            <div className={y.copy}>
              <p>
                Underneath the talk, and most of my work, is one question that has kept following me.
              </p>
              <p className={`${y.pull} ${y.ask}`}>When should we not trust a medical AI system?</p>
              <p>
                &ldquo;<Link href="/research/when-retrieval-hurts">When Retrieval Hurts</Link>&rdquo;, my first-author paper, is where I started looking. We let an AI look up similar cases before it described a chest X-ray. The right cases made it far better. The wrong ones left it worse off than having no help at all. What I took from it is that how a system fails deserves as much attention as how well it does.
              </p>
              <p>
                On 9 December, I presented it at the Africa in AI workshop at NeurIPS. The room was in Atlanta. I was in Lagos. I called it &ldquo;a particularly meaningful milestone&rdquo; when I posted about it, which is a very tidy way of saying how much it meant.
              </p>
              <p>
                I didn&rsquo;t get there alone. Three co-authors did the work with me, and Nithub supported us with the computing power to do it.
              </p>
            </div>
          </div>
          <div className={`${y.wrap} ${y.neurips}`}>
            <Photo
              src={neurips}
              alt="The NeurIPS session screen, with a host in Atlanta on the left and Emmanuel presenting by video on the right"
              caption="9 December, NeurIPS 2026. Atlanta on the left, Lagos on the right."
              sizes={FULL}
            />
          </div>
        </section>

        <section className={y.because}>
          <div className={y.wrap}>
            <div className={`${y.narrow} ${y.doors}`}>
              <p>
                Some doors closed this year, and I felt those more than I let on. I would have loved where they led.
              </p>
              <p>
                <strong>Still, I&rsquo;m grateful for the year I had.</strong>
              </p>
            </div>
            <p className={y.statement}>
              Because look at what else was in it. <span>The fellowship that said no in April found me a mentor in December.</span> The paper
              one workshop turned down became the talk I gave at a NeurIPS workshop. Same paper, same me, different reader.
            </p>
            <div className={`${y.narrow} ${y.toRight}`}>
              <p>
                And there was all the life in between. A second team and a third prize, for something called <Link href="/engineering/amebo">Amebo</Link>. Other people&rsquo;s papers to review, and a paper to read every week with ML Collective. An elections hackathon. A UNDP event about AI and language. A role as a Google Student Ambassador. <Link href="/engineering/aidcare">AidCare</Link>, which I&rsquo;m still building, so that a health worker can find the right guidance when it matters. A new website. A bootcamp that ended a week before Christmas. A day job, through all of it.
              </p>
              <p>
                About sixty emails said no to me this year. The good days are harder to count. They fill my photos.
              </p>
            </div>
          </div>
        </section>

        <footer className={y.end}>
          <Image src={sky} alt="Open blue sky above a line of cloud, seen from the flight home from Accra" fill sizes="100vw" quality={80} />
          <div className={y.wrap}>
            <div className={y.narrow}>
              <p>
                Thank you, God, first. Then my co-authors, my students, every mentor who answered an email, and everyone who wrote me a recommendation close to a deadline. I know I tested some of you. If you&rsquo;re in these photos, you&rsquo;re the reason I took them.
              </p>
              <p>
                Next year, I&rsquo;ll finish my degree. I&rsquo;ll keep following that question. And I&rsquo;m waiting to hear from graduate schools.
              </p>
            </div>
            <p className={y.last}>
              <span>This year, the work got there before me. </span>
              <span>Next year, we go together.</span>
            </p>
            <p className={y.more}>
              <Link href="/writing">More writing</Link>
            </p>
          </div>
        </footer>
      </article>
    </Layout>
  );
}
