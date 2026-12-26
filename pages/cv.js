import Layout from "../components/Layout";
import Meta from "../components/Meta";
import { Authors } from "../components/inner";
import { fellowship, service } from "../data/experience";
import { publications } from "../data/publications";
import { LINK_LABELS, LINK_ORDER } from "../lib/pubLinks";
import styles from "../styles/CV.module.css";

const cv = {
  name: "Emmanuel Idoko",
  title: "Software Engineer · AI/ML Engineer · Researcher",
  email: "eemmanuel.idoko@gmail.com",
  location: "Lagos, Nigeria",
  github: "https://github.com/pidoxy",
  linkedin: "https://www.linkedin.com/in/emmanuelidoko/",
  scholar: "https://scholar.google.com/citations?hl=en&user=hHEK0h0AAAAJ",

  education: [
    {
      degree: "B.Sc. Computer Science",
      institution: "University of Lagos",
      period: "2021 – 2027",
      detail: "",
    },
    {
      degree: "AI Programming with Python Nanodegree",
      institution: "Udacity",
      period: "Oct 2023 – Jan 2024",
      detail: "AWS AI & ML Scholarship program.",
    },
  ],

  experience: [
    { ...fellowship, type: "Fall 2026 cohort", bullets: [fellowship.detail] },
    {
      role: "Instructor, AI for Software Engineering",
      org: "The AI Colony Academy",
      period: "Jul 2026 – Present",
      type: "Contract · Remote",
      bullets: [
        "Built and teach the first cohort of an eight-week AI for Software Engineering course on Thinkific: recorded the on-camera concept segments and screen-recorded code practicals myself.",
        "Run two live sessions a week: Tuesday on instructing and controlling AI coding tools and agents, Saturday on core engineering principles, with the class building one classroom reservation service across sessions.",
        "Write the facilitator notes, slides, checkpoint work and quiz questions for every session, fact-checked against sources.",
      ],
    },
    {
      role: "Lead, Vision Language Group",
      org: "ML Collective Africa",
      period: "May 2026 – Present",
      type: "Remote",
      bullets: [
        "Lead a research group on grounded, reliable vision-language models for medical imaging.",
        "First author on the group's paper When Retrieval Hurts, an oral at the Africa in AI Workshop at NeurIPS 2026.",
      ],
    },
    {
      role: "Head of the AI/ML Track",
      org: "Consulting Club of Lagos",
      period: "Mar 2026 – Present",
      type: "Leadership",
      bullets: [
        "Lead an eleven-week programme (Fall 2026, Demo Day 14 Jan 2027) that trains emerging consultants to evaluate, scope and recommend responsible AI for Nigerian organisations; designed the curriculum and teach Weeks 1, 3 and 10.",
        "Wrote the assignment pack and rubrics: one artefact a week for a single AI transformation engagement, from client note and readiness assessment to risk register, architecture roadmap and business case.",
        "Built the industry speaker pipeline with briefs and session packs, and write the case material, including a Jumia Nigeria solution architecture case from public sources.",
      ],
    },
    {
      role: "Co-Founder & AI Lead",
      org: "AidCare",
      period: "May 2025 – Present",
      type: "Founding",
      bullets: [
        "Lead the AI work on a platform started with a team led by Sodiq Sanusi.",
        "Built retrieval over 500+ Nigerian clinical protocols for a frontline decision-support platform.",
        "Built public triage, language-aware guidance, and offline-friendly safety flows for care settings with limited specialist access.",
        "Shaping clinician workspace foundations with patient and consultation workflows, access control, and auditability.",
      ],
    },
    {
      role: "Software Engineer",
      org: "HabariPay – GTCO",
      period: "Sep 2024 – Present",
      type: "Contract · Hybrid",
      bullets: [
        "Full-stack engineering on enterprise events software, including AI-powered product features, at the fintech subsidiary of Guaranty Trust.",
        "Built vendor management application (Next.js, Node.js, PostgreSQL) used by 260+ attendees.",
        "TF-IDF recommendation engine and Gemini-powered product summaries.",
      ],
    },
    {
      role: "Independent ML Researcher",
      org: "ML Collective",
      period: "Sep 2024 – Present",
      type: "Remote",
      bullets: [
        "Research in medical imaging and computer vision: Few-Shot Sampling.",
        "Weekly paper analysis, hypothesis formulation, and experimental protocol design.",
        "Co-authored SharpXR (MIRASOL Workshop, MICCAI 2025) and VAMAE (ICPR 2026); first author on When Retrieval Hurts (Africa in AI at NeurIPS 2026).",
      ],
    },
    {
      role: "Software Engineer Intern",
      org: "NitHub (UNILAG Innovation Hub)",
      period: "Feb 2023 – Present",
      type: "Internship",
      bullets: [
        "Designed and deployed AI/ML-integrated IoT systems in collaboration with student innovators.",
        "Represented the hub at the Lagos Chamber of Commerce and Industry program showcasing products.",
      ],
    },
    {
      role: "Software Engineer – Data and AI",
      org: "Wema Bank Plc.",
      period: "Aug 2024 – Dec 2024",
      type: "Internship · Hybrid",
      bullets: [
        "Built Wema Wiki, an AI chatbot integrated into Microsoft Teams enabling 2,000+ staff to query bank documentation.",
        "Developed advanced SQL scripts for data requests across departments.",
        "Product recommendation model with OpenAI; Play Store comment analytics pipeline.",
      ],
    },
    {
      role: "Software Engineer – Data Structures & Algorithms",
      org: "Wolfstation",
      period: "May 2024 – Aug 2024",
      type: "Apprenticeship · Remote",
      bullets: [
        "Named one of the top three students in the Data Structures and Algorithms programme.",
        "Engineered a contact-lookup system with an array-implemented trie: 20% faster with 98.73% space optimization versus baseline implementations.",
        "Hosted and facilitated problem-solving sessions and competitive-programming hackathons.",
        "Advanced data-structure and algorithm patterns, solving complex challenges in Python.",
      ],
    },
    {
      role: "AWS AI & ML Scholar",
      org: "Amazon Web Services",
      period: "Oct 2023 – Jan 2024",
      type: "Scholarship · Remote",
      bullets: [
        "Awarded the AWS AI & Machine Learning Scholarship and completed all requirements ahead of schedule.",
        "Built an end-to-end image classification system using Python, PyTorch, and CNNs.",
        "Deployed via command-line interface on cloud-based GPU (CUDA) infrastructure.",
      ],
    },
    {
      role: "Cloud Engineer",
      org: "NexaScale",
      period: "Feb 2023 – May 2023",
      type: "Apprenticeship · Remote",
      bullets: [
        "Automated 30+ AWS resources with Terraform; microservice app containerized with Docker.",
        "Orchestrated on Kubernetes (AKS); worked across AWS, Azure, and GCP.",
      ],
    },
    {
      role: "Lead Software Developer",
      org: "Zuri Chat",
      period: "Jul 2021 – Nov 2021",
      type: "Contract",
      bullets: [
        "Developed virtual music and chess room features with WebRTC: real-time A/V sync, multiplayer, third-party API integration.",
        "Led cross-language team integration; optimized response times by 50% via caching.",
        "Managed deployment pipeline with GitHub Actions and Jenkins.",
      ],
    },
    {
      role: "Frontend Developer, Hackathon Finalist",
      org: "HackOR Hackathon",
      period: "Mar 2021",
      type: "Hackathon · Virtual",
      bullets: [
        "Built a food-sharing platform enabling people to share and receive surplus food to reduce waste.",
        "HackOR 2021 Finalist.",
      ],
    },
  ],

  // The publications come from data/publications.js so statuses never drift;
  // these are the extra CV-only entries.
  extraPublications: [
    {
      title: "Cross-Modality Attention Fusion for Chest X-ray Diagnosis",
      authors: "E. Idoko et al.",
      venue: "Ongoing Research",
      year: "In Progress",
      status: "Working Paper",
      links: {},
    },
    {
      title: "SharpXR Research Poster Presentation",
      authors: "E. Idoko",
      venue: "MIRG-ICAIR 2025, Machine Intelligence Research Group Conference",
      year: "2025",
      status: "Poster",
      links: {},
    },
  ],

  skills: {
    "Machine Learning & AI": [
      "PyTorch, TensorFlow, Hugging Face Transformers",
      "FAISS, Sentence Transformers, LangGraph",
      "OpenAI API, Gemini API",
      "Computer Vision (OpenCV, ViTs)",
      "Whisper ASR, Tesseract OCR",
      "Scikit-learn, Pandas, NumPy, Matplotlib",
    ],
    "Programming Languages": [
      "Python, TypeScript, JavaScript",
      "Java, C#, SQL, Bash",
      "C (systems & assembly)",
    ],
    "Frameworks & Infrastructure": [
      "Next.js, React, Node.js, FastAPI",
      "PostgreSQL, MongoDB, SQLite",
      "Docker, Kubernetes, Terraform",
      "AWS, Azure, GCP, DigitalOcean",
      "GitHub Actions, Jenkins, Azure DevOps",
    ],
  },

  awards: [
    "Fatima Fellowship, Fall 2026 · Pre-doctoral Research Fellow (Fatima Institute for Global AI Research)",
    "Amala Hackathon 2025 (GDG Lagos) · Winner, ₦2,000,000 · team lead, Amala Atlas · 105 participants",
    "ACVSS 2026 · Full grant · One of 31 participants selected from 312 applicants",
    "HackZurich 2021 · Hybrid Team Award (Coffee_Break)",
    "Virtue Foundation Platform · 2nd, MIT Hack-Nation × Databricks 2026",
    "Amebo · 3rd of 9, Pan-African Assistive Technology Workshop (AFRETEC) 2026, ₦1,000,000",
    "Meta Global Hackathon 2022 · 14th in EMEA, 47th globally",
    "AccessLearn · 2nd, AFRETEC UNILAG Inclusion Team Innovation Challenge 2026 (mentor & builder)",
    "HackLab Nigeria 2022 · PheraCAM, first runner-up · ₦300,000 team grant · 800+ participants",
    "HackOR 2021 · Finalist (Foodify)",
    "Nigerian Higher Education Foundation (NHEF) Scholar",
    "Jim Ovia Foundation Scholar",
    "PICFI Scholar (2025)",
    "Squad Hackademy Scholar",
    "AWS AI & ML Scholarship Recipient",
    "Deputy Trainings & Competitions Lead · GDSC UNILAG",
    "Project Lead · Unilag Data Community (250+ students)",
  ],

  certifications: [
    "Microsoft Azure AI Fundamentals",
    "Google Cloud Essentials",
    "Udacity · AI Programming with Python",
    "Game of Learners · AI & ML in Azure Clinics",
    "NexaScale · Cloud Engineering",
    "Wolfstation · Data Structures & Algorithms",
  ],
};

const PAPERS = [
  ...publications.map((p) => ({ title: p.title, authors: p.authors, venue: p.venue, year: p.year, status: `${p.status} · ${p.position}`, links: p.links, href: `/research/${p.slug}` })),
  ...cv.extraPublications,
];

function Section({ title, children }) {
  return (
    <section className={styles.section}>
      <h2 className="eyebrow">{title}</h2>
      {children}
    </section>
  );
}

function Row({ when, children }) {
  return (
    <div className={styles.row}>
      <div className={`mono ${styles.when}`}>{when}</div>
      <div className={styles.what}>{children}</div>
    </div>
  );
}

export default function CV() {
  return (
    <Layout>
      <Meta
        title="CV"
        description="Emmanuel Idoko’s curriculum vitae includes his research, engineering experience, publications, mentoring and awards."
        path="/cv"
      />

      <div className="container">
        <article className={styles.sheet}>
          <header className={styles.head}>
            <div>
              <h1 className={styles.name}>{cv.name}</h1>
              <p className={styles.role}>{cv.title}</p>
            </div>
            <div className={`mono ${styles.contact}`}>
              <a href={`mailto:${cv.email}`}>{cv.email}</a>
              <span>
                <a href={cv.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>{" "}
                ·{" "}
                <a href={cv.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>{" "}
                ·{" "}
                <a href={cv.scholar} target="_blank" rel="noopener noreferrer">
                  Scholar
                </a>
              </span>
              <span>pidoxy.com</span>
            </div>
          </header>

          <Section title="Education">
            {cv.education.map((ed) => (
              <Row key={ed.institution} when={ed.period}>
                <p className={styles.title}>{ed.degree}</p>
                <p className={styles.org}>{ed.institution}</p>
                {ed.detail ? <p className={styles.detail}>{ed.detail}</p> : null}
              </Row>
            ))}
          </Section>

          <Section title="Experience">
            {cv.experience.map((exp) => (
              <Row key={exp.role + exp.org} when={exp.period}>
                <p className={styles.title}>{exp.role}</p>
                <p className={styles.org}>
                  {exp.org} <span className={styles.type}>· {exp.type}</span>
                </p>
                <ul className={styles.bullets}>
                  {exp.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </Row>
            ))}
          </Section>

          <Section title="Publications">
            {PAPERS.map((pub) => (
              <Row key={pub.title} when={pub.year}>
                <p className={styles.title}>{pub.href ? <a href={pub.href}>{pub.title}</a> : pub.title}</p>
                <Authors authors={pub.authors} />
                <p className={styles.detail}>
                  {pub.venue} · {pub.status}
                </p>
                {Object.keys(pub.links).length ? (
                  <p className={`mono ${styles.links}`}>
                    {LINK_ORDER.filter((key) => pub.links[key] && key !== "announcement").map((key) => (
                      <a key={key} href={pub.links[key]} target="_blank" rel="noopener noreferrer">
                        {LINK_LABELS[key]}
                      </a>
                    ))}
                  </p>
                ) : null}
              </Row>
            ))}
          </Section>

          <Section title="Reviewing & mentoring">
            {service.map((item) => (
              <Row key={item.title} when={item.when}>
                <p className={styles.title}>{item.title}</p>
                <p className={styles.detail}>{item.detail}</p>
              </Row>
            ))}
          </Section>

          <Section title="Skills">
            {Object.entries(cv.skills).map(([category, items]) => (
              <Row key={category} when={category}>
                <p className={styles.detail} style={{ color: "var(--ink)" }}>
                  {items.join(" · ")}
                </p>
              </Row>
            ))}
          </Section>

          <Section title="Awards & recognition">
            <ul className={styles.list}>
              {cv.awards.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </Section>

          <Section title="Certifications">
            <ul className={styles.list}>
              {cv.certifications.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </Section>
        </article>
      </div>
    </Layout>
  );
}
