// "Moments" — event stories that pair a write-up with photos. Photos attach to
// a moment when their Cloudinary folder (or filename prefix) matches the slug,
// e.g. photos in folder "portfolio/mark-internship-2026/…". Order controls
// display order (top = first). Add a moment by adding an entry here + photos.
export const moments = [
  {
    slug: "nithub-ai-literacy-2026",
    title: "Nithub AI Literacy Day: Introduction to AI and Prompting",
    date: "Sep 2026",
    role: "Beginner Track Facilitator · University of Lagos",
    writeup: [
      "I facilitated the beginner track at Nithub AI Literacy Day at the University of Lagos, introducing academics, students, professionals, and entrepreneurs to practical ways of using AI for learning, research support, writing, planning, and everyday work.",
      "We explored a six-part structure for clearer prompts: role, task, context, constraints, examples, and output format. Specifying the audience, purpose, length, and examples gives an AI tool more useful direction, but clearer instructions do not guarantee a correct answer.",
      "Alongside hands-on prompting, we discussed hallucinations, fabricated references, bias, and the risks of sharing sensitive information. The three habits I wanted participants to leave with were simple: give better instructions, protect sensitive data, and verify before use.",
    ],
    links: [
      {
        label: "View LinkedIn post",
        href: "https://www.linkedin.com/posts/emmanuelidoko_ailiteracy-responsibleai-nithub-ugcPost-7518736230390321155-HXi8/",
        type: "external",
      },
    ],
  },
  {
    slug: "imagine-2026",
    title: "IMAGINE 2026 - Imaging Without Borders MRI Build Lab",
    date: "Jun–Aug 2026",
    role: "Analysis group · MAI Lab, Lagos",
    writeup: [
      "I joined the Analysis group at the Lagos site of CAMERA’s Imaging Without Borders Summer School, a hybrid programme on building affordable, open-source MRI systems. The programme ran from 27 June to 29 August and covered scanner hardware, pulse programming, signal processing and quality assurance.",
      "At the 10–14 August Build Lab, the Lagos team assembled the ERNIE educational scanner and a three-axis robot at the Medical Artificial Intelligence Lab. The robot moved a gaussmeter probe through the magnet bore so the team could compare field strength across 525 positions.",
      "I co-authored the team’s preliminary report on the build and field measurements, listed as poster P449 in the ESMRMB 2026 programme. CAMERA issued my Certificate of Attendance on 3 November 2026.",
    ],
    links: [
      { label: "Certificate of Attendance (PDF)", href: "/documents/imagine-2026-certificate-of-attendance.pdf", download: true },
      { label: "ESMRMB poster P449", href: "/research/building-mri-capacity-in-nigeria" },
      { label: "Official summer school programme", href: "https://event.fourwaves.com/imagine" },
      {
        label: "View LinkedIn post",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7507753718310793216/",
        type: "external",
      },
    ],
  },
  {
    slug: "ai-tools-secondary-school-girls",
    title: "Digital Generation: Design Thinking and AI for Secondary School Girls",
    date: "Aug 2025",
    role: "Facilitator · OWSD UNILAG Branch",
    writeup: [
      "I spoke to a group of girls aged 13 to 16 at an outreach organised by Dr. Omolola Ogbolumani under the Organization for Women in Science for the Developing World (OWSD), part of its International Day of the Girl Child 2025 programme, themed \"Digital Generation: Our Generation.\"",
      "My session covered design thinking and what artificial intelligence makes possible, with one aim: for them to see themselves as future innovators. To make the process stick, I designed a comic booklet with ChatGPT's Sora and Google's Whisk that turns the design-thinking process into a story they could follow page by page.",
      "The girls then built their own projects in MIT App Inventor, guided by a handbook that takes them from design thinking to a working app and a judged competition. I worked alongside a team of student tutors to support them through it.",
    ],
    links: [
      {
        label: "Download OWSD Competition Handbook",
        href: "/documents/owsd-competition-handbook.docx",
        type: "external",
        download: true,
      },
      {
        label: "View LinkedIn post",
        href: "https://www.linkedin.com/posts/emmanuelidoko_privilege-isnt-always-what-we-think-it-is-activity-7359486624449105922-2YdI?utm_source=share&utm_medium=member_desktop&rcm=ACoAAB29peABYwwQjTUE9h-_ziRi4JiLyYW6v1s",
        type: "external",
      },
    ],
  },
  {
    slug: "acvss-2026",
    title: "ACVSS 2026: African Computer Vision Summer School",
    date: "July 2026",
    role: "Attendee · Full Grant",
    writeup: [
      "I was selected as 1 of 31 from 312 applicants, with a full grant, for the African Computer Vision Summer School (ACVSS 2026), hosted at the Google AI Community Center in Accra.",
      "It's an intensive gathering of African students with 15+ scientists from around the world: lectures, hands-on sessions, and mentoring across advanced vision architectures, diffusion models, self-supervised and multimodal learning, 3D vision, world models, fairness, and ethics.",
    ],
    links: [
      { label: "ACVSS on my video", href: "https://x.com/ACVSS_AI/status/2086747633037803902", type: "external" },
      { label: "About ACVSS", href: "https://www.acvss.ai/", type: "external" },
    ],
  },
  {
    slug: "mark-internship-2026",
    title: "M.A.R.K Internship Initiative",
    date: "May 2026",
    role: "Host & Moderator",
    writeup: [
      "I hosted and moderated the M.A.R.K Internship Initiative, a session by CISA UNILAG and NACOS UNILAG for students serious about internships and global opportunities.",
      "I guided a panel of engineers now at Bloomberg (London) and Goldman Sachs through the realities of breaking into top companies: how they positioned themselves, what actually moved the needle in their applications, and the habits that built a competitive edge. My role was to keep it practical and honest, and draw out advice students could act on the next morning.",
    ],
    links: [
      { label: "Watch Recording", href: "https://www.youtube.com/watch?v=_XcIKOSQldc&t=4325s", type: "video" },
    ],
  },
  {
    slug: "mirg-icair-2025",
    title: "MIRG-ICAIR 2025: SharpXR Poster",
    date: "Nov 2025",
    role: "Poster Presenter",
    writeup: [
      "I presented our paper, SharpXR: Structure-Aware Denoising for Pediatric Chest X-Rays, as a poster at the MIRG-UNILAG International Conference on AI and Robotics: Empowering Africa Through AI and Robotics Research.",
      "Alongside my co-author Solomon Odelola, I walked researchers and industry experts through how SharpXR improves diagnostic image quality for pediatric care, and fielded questions from people pushing the frontiers of AI and robotics across the continent.",
    ],
    links: [
      { label: "Pre-print", href: "https://arxiv.org/abs/2508.08518", type: "external" },
    ],
  },
  {
    slug: "sit-fintech-ai-2025",
    title: "SIT Presents: Fintech × AI",
    date: "May 2025",
    role: "Host",
    writeup: [
      "Hosted SIT Presents: Fintech × AI.",
    ],
    links: [
      {
        label: "View LinkedIn post",
        href: "https://www.linkedin.com/posts/doyin-afolabi-11839b2b6_sit-presents-fintech-x-ai-may-10th-activity-7326629777459621888-qHfB?utm_source=share&utm_medium=member_desktop&rcm=ACoAAB29peABYwwQjTUE9h-_ziRi4JiLyYW6v1s",
        type: "external",
      },
    ],
  },
  {
    slug: "hacklab-2022",
    title: "HackLab Nigeria 2022: My First In-Person Hackathon",
    date: "June 2022",
    role: "Team Phantoms · 1st Runner-Up",
    writeup: [
      "HackLab Nigeria 2022 was my first in-person hackathon: three days at the Africa FinTech Foundry in Lagos among 800+ participants.",
      "With Team Phantoms, I built PheraCam, a real-time facial-recognition camera that tells registered faces from unregistered ones on the edge, for bank branches, churches, schools, homes, and car anti-theft. We placed 1st runner-up, winning a ₦300k grant, two Nvidia Deep Learning Institute vouchers, and a video documentary and branding from BlueAfric Media. It's the event that got me hooked on building under pressure.",
    ],
    links: [
      {
        label: "Watch BlueAfric documentary",
        href: "https://www.instagram.com/p/CfWHkiZKEzP/",
        type: "external",
      },
      {
        label: "View HackLab event photos",
        href: "https://x.com/hacklabfdn/status/1537382809974804480",
        type: "photos",
      },
      {
        label: "Read MyJoyOnline coverage",
        href: "https://www.myjoyonline.com/hacklab-nigeria-ends-12-scalable-ai-big-data-edge-solutions/",
        type: "external",
      },
      {
        label: "Read BusinessDay coverage",
        href: "https://businessday.ng/companies/article/hacklab-foundation-partners-blueafric-media-on-hacklab-hackathon-nigeria-2022/",
        type: "external",
      },
    ],
  },
];
