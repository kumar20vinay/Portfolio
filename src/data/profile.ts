// All portfolio content lives here. Edit this file to update the site.
import { CONTACT_EMAIL, CONTACT_PHONE, EMAILJS_PUBLIC_KEY, EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID } from "astro:env/server";
import type { ImageMetadata } from "astro";
import codexeApp from "../assets/projects/codexe-app.png";

export const person = {
  name: "Vinay Kumar",
  roles: "Software Development Engineer at Amazon Prime Video",
  affiliation: "London, England. B.Tech in Computer Science and Engineering, IIIT Surat (2021–2025).",
  /** Hero introduction: who, what, expertise in one breath. */
  intro:
    "I build software end to end, from APIs and web apps to agentic tools. At Amazon Prime Video, I help make a live platform faster, safer and easier to run.",
  strengths: ["Full-stack: React, Node.js, Spring Boot", "C++, Java, Kotlin, TypeScript, Python", "Cloud on AWS", "Competitive programming in C++: Codeforces Specialist"],
  tagline:
    "A software engineer's story: a competitive coder from Bhopal who captained his college football team and now builds software at Amazon Prime Video in London.",
  summary:
    "Passionate web developer and coder, wanting to explore every tech stack.",
  /** About section: who I am beyond the resume. */
  about: [
    "I'm a software developer at Amazon Prime Video in London. My work there spans security and compliance changes, feature-flag and platform migrations, internal GenAI tools on Amazon Bedrock, and keeping a live service running through on-call and multi-region resiliency.",
    "Before Amazon I built full-stack web apps and ML projects: a real-time collaborative code editor, a chat app, a hotel booking backend and a resume classifier. I enjoy connecting the dots, be it ideas from different disciplines, people from different teams or applications from different industries, and I keep my problem solving sharp with competitive programming in C++.",
    "Away from the keyboard, I captained IIIT Surat's football team and organised sports at the college fest, which taught me as much about leading people as any project.",
  ],
  quote: {
    text: "Your work is going to fill a large part of your life, and the only way to be truly satisfied is to do what you believe is great work. And the only way to do great work is to love what you do. If you haven't found it yet, keep looking. Don't settle. As with all matters of the heart, you'll know when you find it.",
    author: "Steve Jobs",
  },
};

// Contact details and EmailJS keys are read from environment variables
// (.env locally, Vercel settings in production) so they stay out of the repo.
export const contact = {
  location: "London, England",
  phone: { display: CONTACT_PHONE, href: `tel:${CONTACT_PHONE.replace(/[^+\d]/g, "")}` },
  email: CONTACT_EMAIL,
};

// EmailJS public identifiers (sent to the browser by design).
export const emailjs = {
  publicKey: EMAILJS_PUBLIC_KEY,
  serviceId: EMAILJS_SERVICE_ID,
  templateId: EMAILJS_TEMPLATE_ID,
};

export const resume = {
  embed: "https://drive.google.com/file/d/11nVtFhldRzgFY_fLZeWurAYa0d1KS_Ok/preview",
  view: "https://drive.google.com/file/d/11nVtFhldRzgFY_fLZeWurAYa0d1KS_Ok/view",
};

export const socials = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/vinay20kumar/" },
  { name: "GitHub", href: "https://github.com/kumar20vinay" },
  { name: "X", href: "https://x.com/vinayku15568823" },
  { name: "Instagram", href: "https://www.instagram.com/vince.vinay/" },
] as const;

export type SocialName = (typeof socials)[number]["name"];

export const codingProfiles: {
  site: string;
  rank: string;
  maxRating: number;
  href: string;
}[] = [
  { site: "Codeforces", rank: "Specialist", maxRating: 1447, href: "https://codeforces.com/profile/Vinay2011" },
  { site: "LeetCode", rank: "Knight, 600+ problems solved", maxRating: 1837, href: "https://leetcode.com/Kumar_Vinay/" },
  { site: "CodeChef", rank: "2 Star", maxRating: 1562, href: "https://www.codechef.com/users/harvey_ross101" },
];

// Quick facts shown beside the About text.
export const atAGlance = [
  { label: "Currently", value: "Software Development Engineer 1, Amazon Prime Video" },
  { label: "Based in", value: "London, England" },
  { label: "Education", value: "B.Tech Computer Science and Engineering, IIIT Surat, CGPA 8.84" },
  { label: "Main languages", value: "C++, Java, Kotlin, TypeScript, Python" },
  { label: "Interests", value: "Distributed systems, web development, AI/ML, competitive programming, football" },
];

export const skills = [
  { group: "Programming languages", items: ["C++", "C", "Python", "Java", "Kotlin", "JavaScript", "TypeScript", "SQL", "Rust"] },
  { group: "AI/ML & GenAI", items: ["Amazon Bedrock", "Agent Orchestration", "Prompt Engineering", "MCP Servers", "Machine Learning", "Scikit-Learn"] },
  { group: "Frontend", items: ["React.js", "Redux", "HTML5", "CSS"] },
  { group: "Backend & frameworks", items: ["Node.js", "Express.js", "Spring Boot", "REST APIs", "Microservices", "WebSockets"] },
  { group: "Databases & messaging", items: ["MongoDB", "MySQL", "DynamoDB", "Firebase", "Amazon SQS", "Amazon SNS"] },
  { group: "Cloud & DevOps", items: ["AWS (EC2, S3, Lambda, IAM, VPC, ECS, ELB)", "Docker", "Kubernetes", "CI/CD", "Git", "GitHub"] },
  { group: "Architecture & concepts", items: ["Distributed Systems", "System Design", "Object-Oriented Programming", "Data Structures & Algorithms", "Linked Lists", "Stacks & Queues", "Operating Systems", "Computer Networks", "DBMS"] },
  { group: "Engineering practices", items: ["Agile", "Scrum", "SDLC", "AI-Assisted Development (Claude, Kiro)", "Debugging", "Testing", "Code Review", "On-Call Support"] },
];

export type Challenge = { title: string; text: string };

export type CaseStudy = {
  /** One-line summary shown under the project name. */
  summary: string;
  /** Quick overview shown before the full case study is expanded: one or two lines each. */
  brief: { problem: string; approach: string; result: string };
  role: string;
  problem: string;
  /** Plain-language overview that accompanies the architecture diagram. */
  architecture: string;
  challenges: Challenge[];
  code: { file: string; lang: "js" | "python"; source: string };
  results: string[];
  next?: string;
  screenshot?: { image: ImageMetadata; alt: string; caption: string };
};

export type Project = {
  name: string;
  kind: string;
  stack: string[];
  description: string;
  repo: string;
  live?: string;
  caseStudy?: CaseStudy;
};

export const projects: Project[] = [
  {
    name: "CodEXE",
    kind: "Real-time collaboration",
    stack: ["React", "Redux", "Material UI", "CodeMirror", "Yjs", "WebAssembly", "Node.js", "Express", "Socket.io", "MongoDB", "JWT", "Vercel", "Render"],
    description:
      "A web-based remote coding platform where several people edit the same file live, see each other's cursors and run the code together in the browser. Built on the MERN stack, with code files stored in the database so nothing gets misplaced.",
    repo: "https://github.com/kumar20vinay/CodEXE",
    live: "https://cod-exe-client.vercel.app",
    caseStudy: {
      summary: "A shared code editor in the browser: people edit the same file live, see each other's cursors, run C++, Java, Python or JavaScript, and guests join with just an invite ID.",
      brief: {
        problem: "Pairing on code meant screen-sharing or pasting snippets back and forth.",
        approach: "CodeMirror and Yjs on a React client; Socket.io servers in two regions; code compiles and runs in the browser with WebAssembly.",
        result: "Live: share an invite ID, edit together without overwrites and run the code for everyone to see.",
      },
      role: "Full-stack: designed and built the client, servers, data model and deployment.",
      problem:
        "Pairing on code or practising interviews usually means screen-sharing or pasting code back and forth. I wanted a shared editor anyone could join from a link without signing up, where everyone can also run the code and see the same output, while owners keep a private dashboard of their spaces.",
      architecture:
        "A React client (CodeMirror editor, Redux state, Material UI) on Vercel talks to Node.js and Express servers on Render, one in Frankfurt and one in Oregon. Each space belongs to one region, picked when it is created as the server that answers the creator first. Everyone in a space connects to that region's server, which keeps a Yjs document for the space and relays only changes. A JWT-protected REST API handles accounts and spaces, and MongoDB Atlas stores users and saved code.",
      challenges: [
        {
          title: "Edits that never overwrite",
          text: "Sending the whole file on each keystroke meant simultaneous typing could overwrite. I switched to Yjs: the server merges each change into a shared document and relays only the change, so edits combine cleanly and everyone sees each other's cursors.",
        },
        {
          title: "Two regions, one document",
          text: "With servers in Europe and the US, two people could end up on different copies of a space. Each space now has a home region; joining from the wrong server is refused and the client reconnects to the right one, so a space is never split.",
        },
        {
          title: "Running code safely",
          text: "Code runs in the browser of whoever presses Run, in a Web Worker: Clang and Pyodide compiled to WebAssembly for C++ and Python, javac with TeaVM for Java. There is no server queue and nobody's code reaches the server, which only relays the size-capped output to the space.",
        },
        {
          title: "Accurate presence",
          text: "Who is in a space is worked out from the live socket connections, not stored, so refreshing or closing a tab never leaves a stale entry, and one person with several tabs counts once.",
        },
      ],
      code: {
        file: "Server/collab.js",
        lang: "js",
        source: `io.on("connection", (socket) => {
  // Join a space: send the full shared document once
  socket.on(ACTIONS.COLLAB_JOIN, async ({ spaceId }) => {
    // Refused if this space's home is the other region
    const live = await loadDoc(spaceId);
    socket.join(spaceId);
    socket.emit(ACTIONS.COLLAB_INIT, {
      epoch: live.epoch,
      update: Y.encodeStateAsUpdate(live.doc),
    });
  });

  // Then only changes travel: merge, relay to the room
  socket.on(ACTIONS.COLLAB_UPDATE, async ({ spaceId, update }) => {
    const live = await docs.get(spaceId);
    if (!live) return;
    Y.applyUpdate(live.doc, new Uint8Array(update));
    socket.broadcast.to(spaceId)
      .emit(ACTIONS.COLLAB_UPDATE, update);
  });
});`,
      },
      results: [
        "Live: create a space, share the invite ID and edit together, with everyone's cursor shown.",
        "Run C++, Java, Python and JavaScript with your own input; everyone in the space sees who ran it and the output.",
        "Syntax highlighting for 5+ programming languages, with light and dark themes.",
        "Supports concurrent editing for 50 users.",
        "The servers are on Render's free plan, so the first request after a quiet spell can take 30–60 seconds.",
      ],
      next: "Add a chat sidebar and voice calls so collaborators can talk while they code, and let people download the file.",
      screenshot: {
        image: codexeApp,
        alt: "CodEXE home page with the headline 'Code together, in one file.', fields for an invite ID and name, and an editor preview showing two collaborators' cursors.",
        caption: "The live home page: guests join with an invite ID, owners log in to create spaces.",
      },
    },
  },
  {
    name: "ResWork",
    kind: "Machine learning",
    stack: ["Python", "scikit-learn", "TF-IDF", "Apache Tika", "spaCy", "pandas"],
    description:
      "A machine learning resume classifier that predicts a resume's job category, so users can check their resume beforehand.",
    repo: "https://github.com/kumar20vinay/Resume_Prediction",
    caseStudy: {
      summary: "Reads a resume PDF, extracts the candidate's details and predicts the job category it fits best.",
      brief: {
        problem: "Students had no quick way to see how their resume reads to a screener.",
        approach: "Apache Tika extracts the text, TF-IDF turns it into features and a random forest predicts the category.",
        result: "89% accuracy in predicting the job category, with a 15% gain in core classification metrics.",
      },
      role: "Built the data cleaning, model training and evaluation, and the resume parser.",
      problem:
        "Students and placement cells have no quick way to see how a resume reads to a screener. ResWork parses a resume and predicts the job category it is most aligned with, so candidates can test and improve it before applying.",
      architecture:
        "Training: a labelled resume dataset is cleaned, turned into TF-IDF features and used to train a classifier. Prediction: a new PDF goes through Apache Tika for text extraction, the same cleaning and vectoriser, and the trained model. Alongside, regex and spaCy pull out the name, email and phone number.",
      challenges: [
        {
          title: "Noisy, unbalanced labels",
          text: "The raw dataset had many overlapping roles. I normalised the labels, merged related categories and dropped those with fewer than 100 resumes, leaving well-balanced classes.",
        },
        {
          title: "Messy resume text",
          text: "A cleaning step strips links, hashtags, handles, punctuation and non-ASCII characters before vectorising, so the model learns from words rather than formatting.",
        },
        {
          title: "Picking the right model",
          text: "I started with a k-nearest-neighbours baseline. Switching to a random forest in a one-vs-rest setup improved the core classification metrics by 15%.",
        },
        {
          title: "Extracting contact details",
          text: "Regex patterns find emails and phone numbers, and a spaCy pattern matcher finds the candidate's name as two consecutive proper nouns.",
        },
      ],
      code: {
        file: "Resume_Predictor.ipynb",
        lang: "python",
        source: `tfidf = TfidfVectorizer(stop_words="english")
features = tfidf.fit_transform(df["Resume"])   # 21,402 features

X_train, X_test, y_train, y_test = train_test_split(
    features, df["Category"], test_size=0.2
)

clf = OneVsRestClassifier(RandomForestClassifier())
clf.fit(X_train, y_train)
print(accuracy_score(y_test, clf.predict(X_test)))`,
      },
      results: [
        "89% accuracy in job category prediction.",
        "15% improvement in core classification metrics over the k-nearest-neighbours baseline.",
        "Trained model and vectoriser saved with pickle, ready to score new resumes.",
      ],
      next: "Next I would expand the categories with more data, and wrap the model in a small web app so anyone can upload a PDF.",
    },
  },
  {
    name: "TalkX",
    kind: "Real-time chat",
    stack: ["React", "Socket.io", "Node.js", "Express", "MongoDB", "JWT"],
    description:
      "Full-stack web application for real-time chatting, with advanced features like authentication and protected routing. Made using React, Redux and MongoDB.",
    repo: "https://github.com/kumar20vinay/TalkX",
  },
  {
    name: "InnSight",
    kind: "Backend API",
    stack: ["Node.js", "Express", "MongoDB", "JWT", "Stripe"],
    description:
      "InnSight is the backend of a hotel booking application for users. Uses modern technology like React JS and enforces efficient authentication and data security.",
    repo: "https://github.com/kumar20vinay/Booking_APP",
  },
  {
    name: "PlayIt",
    kind: "Full-stack web app",
    stack: ["React", "Redux Toolkit", "Chakra UI", "Express", "MongoDB"],
    description:
      "A college project for evaluation. PlayIt acts as an interface between players and local sports providers, connecting them for the sole purpose of finding sports facilities.",
    repo: "https://github.com/kumar20vinay/WEB_PlayIt",
  },
];

// Headline numbers from the current role, shown in the hero.
export const workHighlights = [
  { value: "~$1M/yr", label: "NLB reservations avoided with a 50/50 multi-region split" },
  { value: "90%+", label: "less shadow traffic after multi-region failover" },
  { value: "Instant", label: "feature-flag propagation, down from 20 minutes" },
  { value: "10 min", label: "review prep with a GenAI tool, down from 1–2 hours" },
];

export type Episode = { title: string; text: string; area: string };
export type TimelineItem = {
  date: string;
  title: string;
  org: string;
  location?: string;
  stack?: string[];
  detail?: string;
  points?: Episode[];
};

export const work: TimelineItem[] = [
  {
    date: "Aug 2025 – Present",
    title: "Software Development Engineer 1",
    org: "Amazon Prime Video",
    location: "London, England",
    stack: ["Java", "Kotlin", "TypeScript", "Python", "AWS", "Amazon Bedrock"],
    points: [
      { title: "Multi-region failover", area: "Reliability and scale", text: "Built multi-region failover for Prime Video (**146MM customers, 3 AWS regions**) to handle rising traffic from a new client feature. Cross-region cache warming enabled a **50/50 traffic split** that avoided **~$1M/yr in NLB reservations** and cut shadow traffic by **over 90%**." },
      { title: "Six load balancers", area: "Reliability and scale", text: "One service was still bottlenecked after the split, so I partitioned it across **6 NLBs**. The receiving regions now absorb **2× normal traffic** with peak CPU below **60%**." },
      { title: "Instant feature flags", area: "Platform", text: "Led a feature-flag system migration that cut propagation time from **20 minutes to instant**. Wrote the design doc and aligned stakeholders." },
      { title: "Identity protection", area: "Security and compliance", text: "Drove a compliance change protecting user identity for **13% of compromised customers**. Wrote the alignment doc and passed security certification." },
      { title: "GenAI automation", area: "GenAI tools", text: "Built an internal automation tool on Amazon Bedrock that cut operational review prep from **1–2 hours to 10 minutes**, saving **4 engineering hours a month**." },
      { title: "On call", area: "Operations", text: "Weekly on-call for a live fleet-management platform, resolving **10+ production incidents a month** with product and support teams." },
      { title: "AI pair programming", area: "Developer tools", text: "Use Claude and Kiro daily across Java, Kotlin, TypeScript and Python for boilerplate, refactoring and test scaffolding." },
    ],
  },
];

export const education: TimelineItem[] = [
  {
    date: "2021 – 2025",
    title: "Bachelor of Technology in Computer Science and Engineering",
    org: "Indian Institute of Information Technology Surat",
    detail: "CGPA 8.84/10",
  },
  { date: "2019 – 2020", title: "High School", org: "Kendriya Vidyalaya Bairagarh", detail: "CBSE score: 91.4%" },
  { date: "2017 – 2018", title: "Secondary School", org: "Kendriya Vidyalaya Bairagarh", detail: "CBSE score: 82.6%" },
];

export const positions: TimelineItem[] = [
  {
    date: "Aug 2023 – Sep 2024",
    title: "Captain (Football)",
    org: "IIIT Surat Football Team",
    detail: "Led IIIT Surat's 15-member football team at the 6th Inter-IIIT Sports Meet, alongside 21 other IIITs (over 1,700 students).",
  },
  {
    date: "Aug 2023 – Sep 2024",
    title: "Football Lead",
    org: "Sports Club, IIIT Surat",
    detail: "Appointed as the football lead for the college football team. Organised an intra-college tournament with over 100 participating students.",
  },
  {
    date: "Feb 2024",
    title: "Sports Head",
    org: "Spring Fiesta",
    detail: "Organised over 5 sports (20+ teams) over a period of 3 days, ensuring a continuous display of teamwork. Coordinated with more than 25 subordinates during the process.",
  },
  {
    date: "Feb 2023",
    title: "Management Co-Lead",
    org: "Spring Fiesta",
    detail: "Appointed as co-lead of management for the annual fest of IIIT Surat. Managed over 300 students across various cultural and sports activities.",
  },
  {
    date: "Aug 2022 – Aug 2023",
    title: "Junior Developer",
    org: "GDSC IIIT Surat",
    detail: "Inducted as the web developer at the Google Developer Student Club of IIIT Surat. Responsible for conducting institute-wide events.",
  },
];

export const achievements: TimelineItem[] = [
  {
    date: "Jan 2024",
    title: "Specialist",
    org: "Codeforces",
    detail: "Attained the rank of Specialist after a long year of coding challenges, solving in C++.",
  },
  {
    date: "Sep 2023",
    title: "6th rank",
    org: "CodeRush",
    detail: "Ranked 6th in the college in CodeRush, a coding event organised by Newton School, outperforming over 140 students.",
  },
  {
    date: "Jan 2023",
    title: "Top 15",
    org: "Prometeo 2k23",
    detail: "Prometeo is the annual technical fest of IIT Jodhpur. We participated in HackOverFlow, a 24-hour hackathon, where my team placed in the top 15.",
  },
  {
    date: "Feb 2022",
    title: "Top 20",
    org: "DevHeat Beta",
    detail: "DevHeat Beta is the annual 36-hour hackathon organised by IIIT Surat, where students build something from their own knowledge. My team placed in the top 20 among 40 other teams.",
  },
];
