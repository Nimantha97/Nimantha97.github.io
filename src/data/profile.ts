// Single source of truth for site content. Every fact and number here comes
// from the CV (C:\cv\new\Nimantha_Gayan CV.pdf, Oct 2026). Do not add metrics
// that are not in the CV.

export interface Link {
  label: string;
  href: string;
}

export interface Role {
  title: string;
  period: string;
  points: string[];
}

export interface Job {
  company: string;
  note?: string;
  roles: Role[];
  stack: string[];
}

export interface Project {
  title: string;
  kind: "Production" | "Personal" | "Research";
  summary: string;
  points: string[];
  stack: string[];
  links: Link[];
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export const profile = {
  name: "Nimantha Gayan",
  firstName: "Nimantha",
  lastName: "Gayan",
  role: "Senior Software Engineer",
  focus: ["Data Science", "Generative AI", "ML Systems"],
  location: "Sri Lanka",
  email: "nimanthagayan0309@gmail.com",
  github: "https://github.com/Nimantha97",
  linkedin: "https://www.linkedin.com/in/nimantha-gayan/",
  cv: "Nimantha_Gayan_CV.pdf",
  statement:
    "I build data pipelines and generative AI systems that run in production, from billing engines to RAG assistants and voice agents.",
  summary: [
    "I'm a data scientist and software engineer with 3+ years of experience building and deploying data pipelines, ML/NLP and generative AI solutions in production.",
    "At Dialog Axiata I've delivered an LLM-based resume-screening engine, an AWS Bedrock RAG assistant and MCP tool servers for AI agents, and automated telecom billing and revenue-share workflows.",
    "I work closely with cross-functional teams so the AI we ship lines up with what the business actually needs.",
  ],
} as const;

export const stats = [
  { value: 3, suffix: "+", label: "Years shipping ML & software in production" },
  { value: 50, suffix: "+", label: "Telecom vendors on an automated billing pipeline" },
  { value: 25, suffix: "%", label: "Gain in RFM-score accuracy from forecasting models" },
  { value: 98, suffix: "%", label: "Unit-test coverage on delivered backend APIs" },
] as const;

export const jobs: Job[] = [
  {
    company: "Dialog Axiata PLC",
    note: "Outsourced",
    roles: [
      {
        title: "Senior Software Engineer",
        period: "Jun 2026 — Present",
        points: [
          "Architected a Python/SQLAlchemy pipeline that automates revenue-share billing for 50+ telecom vendors. It aggregates multi-million-row usage data and applies Slab, Tier and Fixed pricing with Decimal precision, replacing a manual Excel process.",
          "Built an on-prem RAG assistant on AWS Bedrock with OpenSearch Serverless and Titan embeddings. It answers IdeaBiz operational questions over docs and live backends through tool-calling, with session and token/cost tracking.",
        ],
      },
      {
        title: "Software Engineer",
        period: "Jan 2025 — Jun 2026",
        points: [
          "Built and maintained the IdeaBiz admin dashboard (React, TypeScript, Redux Toolkit, TailwindCSS) with role-based access control.",
          "Delivered backend REST APIs in FastAPI and Java Spring Boot with 98% unit-test coverage (JUnit/Mockito), in Agile sprints with Jenkins/Bitbucket CI/CD.",
        ],
      },
    ],
    stack: ["Python", "SQLAlchemy", "AWS Bedrock", "OpenSearch", "FastAPI", "Spring Boot", "React", "TypeScript"],
  },
  {
    company: "Softvil Technologies",
    roles: [
      {
        title: "Trainee AI / Computer Vision Engineer",
        period: "Feb 2024 — Jan 2025",
        points: [
          "Developed a production face-recognition system in Python/TensorFlow, fine-tuning FaceNet, VGG16 and MobileNet for high accuracy with limited data, served as real-time inference through Flask APIs.",
          "Optimised preprocessing pipelines with Pandas and NumPy, cutting processing time through vectorisation and batch processing.",
        ],
      },
    ],
    stack: ["Python", "TensorFlow", "FaceNet", "Flask", "Pandas", "NumPy"],
  },
  {
    company: "MAS Capital (Pvt) Ltd",
    roles: [
      {
        title: "Data Science Intern",
        period: "Jan 2023 — Jun 2023",
        points: [
          "Built time-series forecasting models (ARIMA, Exponential Smoothing) to predict customer payment behaviour, improving RFM-score accuracy by 25%.",
          "Automated Python data-processing feeding Power BI, with DAX dashboards and Power Automate alerts for accounts-receivable analytics.",
        ],
      },
    ],
    stack: ["Python", "ARIMA", "Power BI", "DAX", "Power Automate"],
  },
];

export const projects: Project[] = [
  {
    title: "IdeaBiz Telecom Billing & Invoicing",
    kind: "Production",
    summary: "A billing engine for telecom vendors with Fixed, Slab and Tier pricing, SMS-type rules and revenue-share calculations.",
    points: [
      "Pandas ETL migrating legacy Excel billing into a normalised multi-database MySQL schema.",
      "Monthly APScheduler run: data-quality checks, bill generation, Excel/PDF export, S3/SFTP delivery and email notification.",
    ],
    stack: ["Python", "FastAPI", "Pandas", "MySQL", "APScheduler", "AWS S3"],
    links: [],
  },
  {
    title: "IdeaBiz AI Assistant",
    kind: "Production",
    summary: "A RAG assistant on AWS Bedrock that answers operational questions over internal docs and live backends.",
    points: [
      "Claude on Bedrock with OpenSearch Serverless and Titan embeddings for retrieval.",
      "Tool-calling into live systems, streamed over WebSocket, with session and token/cost tracking.",
    ],
    stack: ["FastAPI", "AWS Bedrock", "OpenSearch Serverless", "Titan Embeddings", "WebSocket"],
    links: [],
  },
  {
    title: "Bank Voice Agent",
    kind: "Personal",
    summary: "A full-stack voice AI banking platform: speech-to-text, an LLM agent, then text-to-speech, across six service flows.",
    points: [
      "Groq LLaMA 3.3 70B and Whisper, with custom intent classification for agent orchestration.",
      "Identity verification, rate limiting, session management, audit logging and LangFuse tracing.",
    ],
    stack: ["Python", "FastAPI", "React", "Groq LLaMA", "Whisper", "LangFuse"],
    links: [
      { label: "Live demo", href: "https://bank-voice-agent-fe-oqa1.vercel.app/" },
      { label: "Source", href: "https://github.com/Nimantha97/bank-voice-agent" },
    ],
  },
  {
    title: "ATS Resume Filtering Engine",
    kind: "Personal",
    summary: "Resume screening that blends keyword coverage, TF-IDF similarity and optional LLM relevance into a 0–100 score.",
    points: [
      "Falls back gracefully when the LLM is unavailable, so screening never breaks.",
      "Bulk PDF/DOCX/ZIP ingestion, spaCy NER, CSV export and an accuracy harness against recruiter labels.",
    ],
    stack: ["FastAPI", "spaCy", "scikit-learn", "Groq LLaMA", "PostgreSQL", "Streamlit"],
    links: [],
  },
  {
    title: "Multimodal Sight & Sound Agent",
    kind: "Personal",
    summary: "An agent that answers questions about audio, image and video inputs through one FastAPI backend.",
    points: [
      "Groq Whisper for transcription and BLIP for image captioning.",
      "Every inference run logged to MLflow with inputs, outputs and context.",
    ],
    stack: ["Python", "FastAPI", "Whisper", "BLIP", "Groq LLaMA", "MLflow"],
    links: [],
  },
  {
    title: "Real-time Yoga Pose Estimation",
    kind: "Research",
    summary: "A CNN system that gives live alignment feedback for the Tadasana pose using MediaPipe.",
    points: [
      "Flask web app processing live video for real-time correction.",
      "Published at the 8th International Research Conference, Uva Wellassa University.",
    ],
    stack: ["Python", "Flask", "CNN", "MediaPipe"],
    links: [{ label: "Source", href: "https://github.com/Nimantha97/Yoga_Pose_Estimation_with_MediaPipe" }],
  },
];

export const skills: SkillGroup[] = [
  { name: "GenAI & LLMs", items: ["LangChain", "LLaMA", "OpenAI API", "Qwen", "RAG pipelines", "AWS Bedrock"] },
  { name: "Machine Learning", items: ["TensorFlow", "PyTorch", "CNN", "RNN / LSTM", "Transformers", "NLP"] },
  { name: "Data Engineering", items: ["ETL design", "Pandas", "NumPy", "Multi-DB modelling", "APScheduler", "Power BI / DAX"] },
  { name: "Backend", items: ["Python", "FastAPI", "Flask", "Java Spring Boot", "REST APIs", "JPA / Hibernate"] },
  { name: "Frontend", items: ["TypeScript", "React", "Redux Toolkit", "Next.js", "TailwindCSS"] },
  { name: "Data & Cloud", items: ["MySQL", "PostgreSQL", "MongoDB", "ChromaDB", "AstraDB", "AWS", "Docker", "Jenkins", "GitHub Actions", "Nginx"] },
];

export const education = {
  degree: "BSc (Hons) in Software Engineering",
  school: "University of Kelaniya",
  period: "2020 — 2024",
  gpa: "3.55 / 4.0",
};

export const achievements = [
  { title: "Published research", detail: "CNN-powered pose estimation, 8th International Research Conference, Uva Wellassa University" },
  { title: "4th place, Junior Hackathon 2021", detail: "A data-driven solution to a real-world problem" },
  { title: "Organising committee, RealHack 3.0 – 5.0", detail: "Software Engineering Students' Association" },
  { title: "Committee member, IEEE Student Branch", detail: "University of Kelaniya, 2022 – 2024" },
];

export const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;
