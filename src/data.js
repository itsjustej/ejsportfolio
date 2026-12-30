// All site content lives here. Edit this file to update the portfolio.

export const links = {
  email: 'ellockhart@aggies.ncat.edu',
  phone: '(704) 222-9934',
  phoneHref: 'tel:+17042229934',
  linkedin: 'https://www.linkedin.com/in/enrique-lockhart/',
  github: 'https://github.com/itsjustej?tab=repositories',
  resume: '/Enrique_Lockhart_Resume.pdf',
};

// The drive on the homepage field. month counts from August 2023 (0) to August 2027 (48).
export const drive = [
  {
    company: 'Freelance',
    month: 0,
    period: 'since August 2023',
    play: 'Started building websites for local clients, including a group home company and a senate campaign.',
  },
  {
    company: 'GE Vernova',
    month: 9,
    period: 'May to August 2024',
    play: 'Automated edits across 300+ proposal templates, cutting manual work by over 80%.',
  },
  {
    company: 'SAS',
    month: 21,
    period: 'May to August 2025',
    play: 'Built search and filtering for SAS Visual Analytics in React, and fixed 14 UI bugs.',
  },
  {
    company: 'Cisco',
    month: 33,
    period: 'May to August 2026',
    play: 'Prototyped an AI Security Workbench that prioritizes 283 vulnerability tickets.',
  },
  {
    company: 'Full-time role',
    month: 48,
    period: 'August 2027',
    play: 'Touchdown: an entry-level software job right after I graduate.',
  },
];

export const graduation = { month: 45, label: 'Graduation' };

export const years = [
  { label: '2024', month: 5 },
  { label: '2025', month: 17 },
  { label: '2026', month: 29 },
  { label: '2027', month: 41 },
];

export const experience = [
  {
    company: 'Cisco',
    title: 'Cybersecurity Solutions Intern',
    period: 'May to August 2026',
    points: [
      'Prototyped an AI Security Workbench that prioritizes 283 vulnerability tickets using 5 risk signals, including exposure, SLA risk and remediation effort, and groups recurring findings into campaigns.',
      'Built a knowledge-graph pilot that turned 30 tickets from 4 Jira projects into 4,296 triples, so analysis can be traced across projects.',
      'Built a GitHub Repository Health Scanner that runs 26 evidence-backed checks per repo across security, governance and workflow quality.',
      'Evaluated 4 open-source security platforms to inform a build-vs-buy decision, then joined prioritization, knowledge graphs and repo baselines into one workflow that cut manual triage.',
    ],
  },
  {
    company: 'SAS',
    title: 'Software Engineer',
    period: 'May to August 2025',
    points: [
      'Designed and built a React search and filter feature in SAS Visual Analytics, replacing manual scrolling through 40+ items with near-instant search.',
      'Fixed 14 UI bugs, including one that lost custom column widths when data was reordered and one that cut off text in non-English languages.',
      'Redesigned a key panel from a nested tree to a simpler flat view while preserving its existing functionality.',
    ],
  },
  {
    company: 'GE Vernova',
    title: 'Software Engineer',
    period: 'May to August 2024',
    points: [
      'Wrote a Java script that used APIs to automate edits across 300+ proposal templates, cutting manual work by over 80%.',
      'Analyzed 600+ support tickets with Python (pandas) to find root causes and reduce repeat requests.',
      'Found that 40% of support tickets could be automated in Salesforce, and helped redesign an internal Information Hub in React.',
    ],
  },
  {
    company: 'North Carolina A&T',
    title: 'Teaching Assistant, Computer Program Design (Java)',
    period: 'August 2024 to now',
    points: [
      'Lead weekly reviews and office hours supporting 300+ students, with extra materials that raised average test scores by 8%.',
      'Built a JavaFX autograder in Python and Java for COMP 167 that cut grading time by 80% and boosted major program grades by 13%.',
      'Named Outstanding Undergraduate TA two years in a row.',
    ],
  },
  {
    company: 'Rooted In Code',
    title: 'Co-founder, project lead and vice president',
    period: 'April 2025 to now',
    points: [
      'Lead the student developers building A&T’s Intramural Basketball Stat Tracker, and designed more than 25 of its features.',
      'Set up onboarding and codebase tasks for 15 new members, and mentor high-potential students into hands-on projects.',
    ],
  },
  {
    company: 'Freelance',
    title: 'Full-stack web developer',
    period: 'August 2023 to now',
    points: [
      'Built the site for EverLoving Care, a local group home company, which helped it secure 3 new clients.',
      'Built a campaign site for Michele Palmer Parks, a Raleigh senate candidate, supporting outreach that contributed to the 200 petition signatures that qualified her to run.',
      'Developed a digital archive on the history of the Air Raid football offense, mixing storytelling with interactive design.',
    ],
  },
];

export const earlier = [
  {
    company: 'Codehouse Scholars Initiative',
    title: 'Scholar',
    period: 'July 2023',
    text: 'Spent 4 weeks building interactive web pieces in p5.js: original cartoon characters, video games and audio storyboards.',
  },
];

export const projects = [
  {
    title: 'Flag Football Stat Tracker',
    note: 'Built for A&T flag football',
    image: '/FlagTracker.webp',
    alt: 'Flag football tracker with a field showing the ball and first-down line, play buttons, a roster and the score',
    text: 'Tap a spot on the field to log each play, and it keeps the down, distance and score. Two phones can track the same game live, and every play feeds player stats, league leaders, rankings and a playoff bracket. Choose Viewer to look around.',
    tech: 'React, Tailwind, Supabase',
    code: 'https://github.com/itsjustej/NcatFlagFootballStatTracker',
    demo: { label: 'Open app', href: 'https://flag-stat-tracker.vercel.app/' },
  },
  {
    title: 'Flag Football Play Parser',
    note: 'Say the play, get the stats',
    visual: 'parser',
    text: 'Turns a plain-English description of a play into a structured stat entry. I tested AI models against a rule-based parser on 110 held-out sentences, including slang, misspellings and trick wording.',
    tech: 'Python, pandas, Claude API, Jupyter',
    code: 'https://github.com/itsjustej/FlagFootballNLParser',
  },
  {
    title: 'Intramural Basketball Stat Tracker',
    image: '/StatTracker.webp',
    alt: 'Stat tracker showing two team rosters, the score and a play-by-play feed',
    text: 'An app for scoring A&T’s campus league games live. It handles substitutions, play-by-play and automatic plus/minus, and updates across devices in real time. I lead the student team that builds it.',
    tech: 'React, JavaScript, Node.js, SQL',
    code: 'https://github.com/itsjustej/StatTracker',
    demo: { label: 'Watch demo', href: 'https://www.youtube.com/watch?v=uD8mLNQwiI0' },
  },
  {
    title: 'Gate City Gigs',
    note: 'BeSmart Hackathon',
    image: '/GCG.webp',
    alt: '3D map of downtown Greensboro with job pins beside a list of available jobs',
    text: 'Matches gig workers with nearby jobs around Greensboro on a live map, with separate dashboards for workers and employers. Built in under 48 hours.',
    tech: 'React, Node.js, AWS EC2, Google Maps API',
    code: 'https://github.com/itsjustej/BE_SMART_HACKATHON',
    demo: { label: 'Watch demo', href: 'https://youtu.be/Q4b6pATznEM' },
  },
  {
    title: 'EverLoving Care',
    note: 'Client site',
    image: '/ELC.webp',
    alt: 'EverLoving Care homepage with a photo of the community pool',
    text: 'A mobile-first site for a licensed residential care facility, with animated service listings, job openings and a working contact form.',
    tech: 'React, Tailwind, EmailJS',
    code: 'https://github.com/itsjustej/EverLovingCare',
    demo: { label: 'Open site', href: 'https://everlovingcare.netlify.app/' },
  },
  {
    title: 'Brick Breaker',
    image: '/BrickBreaker.webp',
    alt: 'Brick Breaker game mid-level with rows of colored bricks and a score of 5900',
    text: 'Over 1,000 lines of object-oriented Java, with power-ups, a scoring system that rewards streaks, and game setups you can save and load.',
    tech: 'Java, JavaFX',
    code: 'https://github.com/itsjustej/BrickBreakerBackend',
    demo: { label: 'Watch demo', href: 'https://youtu.be/tr8SMvnLqko' },
  },
];

export const parserDemo = {
  sentence: 'Marcus dumped it off to Jay, who took it 8 yards',
  record: [
    ['Play', 'Pass'],
    ['Passer', 'Marcus'],
    ['Receiver', 'Jaylen'],
    ['Yards', '8'],
    ['Result', 'Complete'],
  ],
  results: [
    { name: 'Best AI model (Claude Sonnet 5.5)', score: 99.5, best: true },
    { name: 'Rule-based parser', score: 67.3 },
  ],
};

export const education = {
  school: 'North Carolina A&T State University',
  degree: 'B.S. Computer Science, expected May 2027',
  gpa: '3.5 GPA, Dean’s List five times',
  organizations:
    'Rooted In Code (vice president), National Society of Black Engineers, Association for Computing Machinery',
  hackathons: ['1st place, hackNCAT 7.5', '1st place, Visa Data Analytics Hackathon'],
  awards: [
    'Outstanding Undergraduate Teaching Assistant, twice',
    'Cisco Scholar',
    'Texas Instruments Scholar',
    'L’Oréal Scholar',
    'Codehouse Scholar',
    'Road2Hire Scholar',
    'NC Next Scholar',
  ],
  coursework:
    'Data Structures, Analysis of Algorithms, Database Design, Programming Languages, Internet Systems, Computer Program Design, Intro to Programming, Discrete Structures, Engineering Statistics, Calculus 1 and 2, Differential Equations, Technical Writing, Social Implications of Computing',
};

export const skills = [
  { name: 'Languages', items: 'Java, TypeScript, JavaScript, Python, C++, SQL, HTML and CSS' },
  { name: 'Web', items: 'React, Tailwind, Node.js, Supabase' },
  { name: 'Data', items: 'Data analytics, data visualization, data science, pandas, machine learning' },
  {
    name: 'Tools and practice',
    items: 'Git, CI/CD pipelines, software development life cycle, AWS, JavaFX, Visual Studio, VS Code, IntelliJ',
  },
];
