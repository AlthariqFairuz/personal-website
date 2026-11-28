// All content is sourced from the CV (public/cv-muhammad-al-thariq-fairuz.pdf).
// Edit this file to update the site.

export interface Link {
  label: string;
  href: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location?: string;
  summary: string;
  highlights?: string[];
  tech: string[];
}

export interface Achievement {
  title: string;
  event: string;
  date: string;
  description: string;
}

export interface Publication {
  title: string;
  kind: 'Conference Paper' | 'Software Copyright';
  date: string;
  authors: string;
  venue: string;
  description: string;
  points: string[];
  metrics: { value: string; label: string }[];
}

export interface Project {
  title: string;
  date: string;
  /** Short label shown above the title */
  kind: string;
  description: string;
  points: string[];
  link: Link;
}

export interface Education {
  school: string;
  degree: string;
  period: string;
  detail: string;
  thesis: string;
}

export const profile = {
  name: 'Muhammad Al Thariq Fairuz',
  shortName: 'Al Thariq',
  role: 'Machine Learning Engineer',
  location: 'Jakarta, Indonesia',
  email: 'althariqfairuz273@gmail.com',
  phone: '+62 813 7488 4029',
  tagline:
    'I research and build machine learning systems, from reinforcement learning for markets and robots to computer vision for disaster response.',
  // Hero intro. Text in [brackets] is highlighted in the accent color.
  intro:
    "I'm an [Informatics Engineering] graduate (cum laude) from [Institut Teknologi Bandung], working as an [AI Engineer] at [Juxtalabs] and a [Research Assistant] at ITB. I build machine learning systems across the full lifecycle, from [reinforcement learning] research presented at [IEEE ICAICTA 2026] and [foundation models] for disaster imagery to [LLM] products shipped in production.",
  summary: [
    'Informatics Engineering graduate (cum laude, GPA 3.6/4.0) from Institut Teknologi Bandung with hands-on experience in machine learning research and in deploying AI systems in practice.',
    'I presented research at IEEE ICAICTA 2026, detect blocked roads after disasters from satellite imagery with a frozen vision foundation model in a cross-disciplinary team, and study camera-based robot learning in simulation. In industry, I build and benchmark LLM systems, from automated call grading to RAG chatbots.',
    'Across this work, my recurring question is how to make knowledge from large models or privileged experts work under limited data and distribution shift. I care about careful evaluation: held-out test sets, multiple seeds, and reporting negative results.',
    'I am looking to contribute to research or industry teams where machine learning is used to solve meaningful, data-driven problems.',
  ],
  cv: '/cv-muhammad-al-thariq-fairuz.pdf',
  // First role (AI Lab Assistant, ITB). Used to compute years of experience.
  careerStart: new Date('2024-09-01'),
};

export const socials: Link[] = [
  { label: 'GitHub', href: 'https://github.com/althariqfairuz' },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/muhammad-althariq-fairuz-10503a247/',
  },
  { label: 'Email', href: 'mailto:althariqfairuz273@gmail.com' },
];

export const experiences: Experience[] = [
  {
    company: 'Juxtalabs',
    role: 'AI Engineer',
    period: 'Apr 2026 — Present',
    summary:
      "Deployed as part of a 3-person engineering team to optimize Bank Mega's telemarketing QC platform, building an automated system to assess and score sales agents' performance.",
    highlights: [
      "Cut QA review time from the full length of a ticket's recordings (30 minutes on average, up to 60) to about 5 minutes per ticket across 12 campaigns.",
      'Reduced the time spent checking call audio by up to 98% by grading recordings automatically instead of listening to them one by one.',
      "Automated the setup of each campaign's grading rules and LLM prompts in line with the bank's SOPs.",
      'Streamlined the QA workflow to handle high daily volumes of sales calls with near-zero manual intervention.',
    ],
    tech: ['Python', 'OpenAI', 'PostgreSQL', 'Redis', 'MinIO', 'RAG', 'LLM'],
  },
  {
    company: 'Institut Teknologi Bandung',
    role: 'Research Assistant',
    period: 'Apr 2026 — Present',
    summary:
      'Built the detection method and its evaluation for a project that finds blocked roads after disasters from before/after satellite images, supporting road network restoration planning with civil engineering researchers at ITB and ITERA. The method reuses a frozen vision foundation model (DINOv3) and trains only a small classifier, so it works with scarce disaster labels.',
    highlights: [
      'Built a blocked-road detector from a frozen DINOv3 ViT-L and an 83k-parameter classifier, reaching F1 0.902 (95% CI 0.879–0.920) on held-out areas of the 2018 Palu earthquake and beating 8 baselines in all 5 test areas, including a published change detector (BIT, +0.20) and road extraction (D-LinkNet, +0.41).',
      'Showed that pretraining matters more than architecture: DINOv3 using only the after image (F1 0.849) beat a ResNet-50 that sees both images (0.715). About 20 further model changes, including fine-tuning, gave no gain; the remaining errors cluster in segments with conflicting labels (56%).',
      'Showed transfer to floods (SpaceNet 8, F1 0.882 after retraining) and linked detection to repair-crew scheduling: in simulation, crews restored access to 93.9% of housing, vs 49.4% without detection.',
    ],
    tech: ['PyTorch', 'DINOv3', 'Hugging Face', 'Python', 'QGIS', 'Computer Vision'],
  },
  {
    company: 'PT Bati Investasi Teknologi',
    role: 'AI Software Engineer',
    period: 'Oct 2025 — Jan 2026',
    summary:
      'Collaborated with the engineering team to develop and maintain scalable software solutions with high code quality and performance. Architected and developed a RAG chatbot to enhance data retrieval capabilities.',
    highlights: [
      'Benchmarked FAISS against the existing Qdrant vector search; FAISS was only 1–2% faster on query latency, not enough to justify switching.',
      "Benchmarked Qwen 12B and GPT-OSS 120B on latency and cost as the LLM behind the chatbot's product-information retrieval.",
    ],
    tech: ['FastAPI', 'TypeScript', 'PostgreSQL', 'Qdrant', 'FAISS', 'RAG'],
  },
  {
    company: 'PT Kilang Pertamina Internasional',
    role: 'AI Engineer',
    period: 'Jul 2025 — Sep 2025',
    summary:
      'Developed proof-of-concept models for equipment predictive maintenance using limited data, and delivered the results through an ASP.NET interface for end users.',
    highlights: [
      'Autoencoder-based anomaly detector with F1-score above 0.75.',
      'Forecasting model built on Amazon Chronos with WAPE below 8%.',
    ],
    tech: ['TensorFlow', 'Deep Learning', 'C#', 'ASP.NET', 'MongoDB'],
  },
  {
    company: 'Institut Teknologi Bandung',
    role: 'Artificial Intelligence Lab Assistant',
    period: 'Sep 2024 — Jun 2026',
    summary:
      'Course assistant for IF2121 Computational Logic, IF3170 Artificial Intelligence, and IF3270 Machine Learning, supporting 194 students over the semester across three concurrent classes.',
    highlights: [
      'Designed and wrote specifications for more than four hands-on ML labs and five major course projects, turning course objectives into practical, gradeable assignments.',
      'Coordinated with lecturers and fellow assistants throughout the course to align lab content, grading standards, and project expectations.',
    ],
    tech: ['Python', 'PyTorch', 'TensorFlow', 'Scikit-learn', 'Jupyter'],
  },
];

export const publications: Publication[] = [
  {
    kind: 'Conference Paper',
    title:
      'Multi-Agent Reinforcement Learning for Portfolio Management on the Indonesia Stock Exchange: A Microstructure-Aware Ablation Study',
    date: 'Oct 2026',
    authors: 'Muhammad Al Thariq Fairuz, Dody Dharma',
    venue: 'Presented at IEEE ICAICTA 2026, Malaysia',
    description:
      'A multi-agent reinforcement learning system for portfolio management on the Indonesia Stock Exchange, trained and evaluated inside a market simulator that models real IDX trading rules. Developed from my undergraduate thesis.',
    points: [
      'Universe of 53 Indonesian stocks on 5-minute data.',
      'Five SAC agents blended through a PPO meta-controller.',
      'Simulator of IDX microstructure: ARA/ARB price limits, asymmetric transaction costs, and lot sizes.',
      'Ablations showed the gains come from policy diversification rather than learned regime adaptation.',
    ],
    metrics: [
      { value: '+7.23%', label: 'Return over 11 walk-forward windows, vs LQ45 at −12.89%' },
      { value: '−19.11%', label: 'Loss on a bear-market holdout, vs LQ45 at −23.22%' },
    ],
  },
  {
    kind: 'Software Copyright',
    title: 'RestoraX',
    date: 'Oct 2026',
    authors: 'M. A. Fairuz, R. Verdian, D. Dharma, F. Zukhruf, et al.',
    venue: 'Copyright holder: Institut Teknologi Bandung · Ministry of Law, Republic of Indonesia',
    description:
      'Computer vision models that detect and classify road damage from satellite and aerial imagery, supporting post-disaster road network restoration planning.',
    points: [
      'Detection and classification of road damage from satellite and aerial imagery.',
      'Built to support restoration planning of road networks after disasters.',
      'Cross-disciplinary collaboration with civil engineering researchers at ITB and ITERA.',
    ],
    metrics: [
      { value: '001514719', label: 'Computer-program copyright registration number' },
      { value: 'ITB × ITERA', label: 'Joint research with civil engineering' },
    ],
  },
];

export const projects: Project[] = [
  {
    kind: 'Robot Learning · Simulation',
    title: 'Camera-Based Robot Learning in MuJoCo',
    date: '2026',
    description:
      'I study how robot policies learned in simulation can work from cameras instead of privileged state. On a simulated SO-101 arm, I distilled a reinforcement-learning expert that sees the true object pose into a student that sees only two 84×84 camera images and its own joint readings. All experiments use three training seeds and repeated evaluations, and the write-up documents negative results too.',
    points: [
      'Built RL pipelines for three simulated robots (Koch arm, SO-101 arm, Unitree Go2 quadruped): 92–96% pick-and-lift success with SAC, sparse-reward success raised from 12% to 96% with HER, and quadruped falls under 1 m/s pushes cut from 62% to 10% with domain randomization.',
      'Distilled a state-based SAC policy into a camera-based CNN policy with DAgger (90% success, 3 seeds). DAgger recovered from mid-episode perturbations 6× more often than behaviour cloning.',
      "Showed that the student's robustness is limited by data coverage rather than teacher quality: collecting data under perturbations nearly doubled recovery (26.5% → 49%), so the student recovered more often than its own teacher (41.5%).",
    ],
    link: { label: 'View on GitHub', href: 'https://github.com/AlthariqFairuz/RL-Mujoco/' },
  },
];

export const achievements: Achievement[] = [
  {
    title: 'Finalist',
    event: 'HACKaSTONE 2026',
    date: 'Oct 2026',
    description:
      'Built an agentic AI learning platform for deaf and hard-of-hearing learners, with real-time sign-language scoring, a two-way sign/speech translation bridge with a 3D signing avatar, and AI-generated accessible lessons and quizzes. Selected for the final round in Amsterdam.',
  },
  {
    title: '1st Place',
    event: 'Gunadarma Code Week 2026',
    date: 'Jun 2026',
    description:
      'Developed Tukangin, an AI-powered home service platform that connects customers with trusted skilled workers for home repair and maintenance.',
  },
  {
    title: 'Innovation Award',
    event: 'BRICS Industrial Innovation Contest 2026',
    date: 'May 2026',
    description:
      'Received the Innovation Award for developing SEAGuard, an AI-driven platform that protects communities from natural disasters such as floods and hurricanes by predicting where they will strike, sending early warnings, and guiding people on how and where to evacuate.',
  },
  {
    title: '1st Honorable Mention',
    event: 'Dinus Application Competition 2026',
    date: 'Jan 2026',
    description:
      'Placed 4th at the 12-hour DINACOM 2026 hackathon with SahabatGuru, a teacher assistant platform that automates exam creation, helps design learning materials and lesson plans (RPP), proctors exams, and analyzes student performance.',
  },
];

export const education: Education = {
  school: 'Institut Teknologi Bandung',
  degree: 'B.Eng. in Informatics Engineering',
  period: '2022 — 2026',
  detail: 'Cum Laude · GPA 3.6 / 4.0',
  thesis:
    'Multi-Agent Reinforcement Learning for Portfolio Management on the Indonesia Stock Exchange with Market Microstructure Modeling (Advisor: Dody Dharma)',
};

export const skills: { group: string; items: string[] }[] = [
  {
    group: 'Machine Learning',
    items: [
      'PyTorch',
      'TensorFlow',
      'Hugging Face',
      'Scikit-learn',
      'Reinforcement Learning',
      'Robot Learning',
      'Computer Vision',
      'Vision Foundation Models',
      'Time-series Forecasting',
    ],
  },
  {
    group: 'AI Engineering',
    items: ['LLMs', 'RAG', 'OpenAI', 'Qdrant', 'FAISS', 'Agentic AI', 'LLM Benchmarking'],
  },
  {
    group: 'Languages & Frameworks',
    items: ['Python', 'TypeScript', 'C#', 'FastAPI', 'ASP.NET'],
  },
  {
    group: 'Data & Infrastructure',
    items: ['PostgreSQL', 'MongoDB', 'Redis', 'MinIO', 'QGIS'],
  },
  {
    group: 'Research & Data Tools',
    items: ['MuJoCo', 'Jupyter Notebook', 'Matplotlib', 'Seaborn'],
  },
];
