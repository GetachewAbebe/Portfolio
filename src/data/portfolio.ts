// All section content lives here. Edit this file to update the site.
// Source: Curriculum_Vitae/src/data/cv.json and the GitHub profile README.

// Files in public/ need "./" addresses, so they work under /Portfolio/ on GitHub Pages.
export const cvFile = "./Getachew_Abebe_CV.pdf";

export const links = {
  cv: "https://getachewabebe.github.io/Curriculum_Vitae/",
  email: "gechachin@gmail.com",
  linkedin: "https://www.linkedin.com/in/getachewabebea/",
  github: "https://github.com/GetachewAbebe",
  medium: "https://medium.com/@getachewabebe",
};

export const profile = {
  name: "Getachew Abebe",
  role: "AI Engineer · Addis Ababa, Ethiopia",
  headline: "Building intelligent systems for finance, fraud detection and enterprise AI.",
  intro:
    "I'm currently with Relevance Lab, delivering AI solutions for EthSwitch: an agentic assistant for billing and lending platforms, workflow automation and real-time fraud detection.",
  availability: "Open to AI/ML roles and research collaborations",
};

export const about = [
  "I build AI systems that have to be right: assistants that answer from real documentation, agents that call tools within strict limits, and pipelines that show where every extracted fact came from.",
  "I've worked in AI and software for 11+ years, moving from agricultural data systems and computer vision research to production RAG and fraud detection. I hold an MSc in Information Systems from Addis Ababa University.",
];

export const focusAreas = [
  {
    title: "Agentic AI",
    text: "Assistants that call tools within strict limits and return validated answers.",
  },
  {
    title: "Grounded RAG",
    text: "Search over documents, contracts and API specifications, with answers tied to their sources.",
  },
  {
    title: "Fraud analytics",
    text: "Real-time scoring, rule configuration and model evaluation for payment systems.",
  },
];

export const skillGroups = [
  {
    title: "AI specializations",
    items: [
      "Generative AI",
      "RAG",
      "LLMs",
      "Vision VLMs",
      "Computer Vision",
      "Prompt Engineering",
      "Federated Learning",
      "Credit Scoring",
      "Fraud Detection",
      "AI Governance",
    ],
  },
  {
    title: "ML and AI frameworks",
    items: [
      "LangGraph",
      "LangChain",
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "Keras",
      "LightGBM",
      "ONNX",
      "OpenCV",
      "Pydantic",
    ],
  },
  {
    title: "Cloud and tools",
    items: [
      "AWS",
      "GCP",
      "Docker",
      "Airflow",
      "Git",
      "n8n",
      "REST APIs",
      "Playwright",
      "PostgreSQL",
      "MySQL",
      "Pinecone",
      "FAISS",
      "ChromaDB",
      "Tableau",
      "Tavus",
      "ElevenLabs",
    ],
  },
  {
    title: "Languages",
    items: ["Python", "SQL", "Java", "C++", "C#", "R"],
  },
];

export type Step = { label: string; note: string; conditional?: boolean };

export type CaseStudy = {
  title: string;
  /** Shown on the card; the rest appears in the case study. */
  summary: string;
  metric: string;
  metricLabel: string;
  problem: string;
  approach: string;
  result: string;
  steps: Step[];
  tech: string[];
  code?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    title: "Document Intelligence Refinery",
    summary:
      "Extracts facts from complex PDFs and links each one to its place on the page. Vision models are used only when confidence is low.",
    metric: "~80%",
    metricLabel: "lower vision-model cost",
    problem:
      "Vision models can read complex PDFs, but running one on everything is expensive, and a fact is hard to trust when you can't see where it came from.",
    approach:
      "Fast, low-cost extraction goes first. A confidence check sends only uncertain extractions to a vision model, and hierarchical PageIndex traversal finds the right part of the document.",
    result: "Vision-model processing cost fell by about 80%, and every fact links to its place on the page.",
    steps: [
      { label: "Complex PDF", note: "text, tables, scans" },
      { label: "Fast extraction", note: "low cost" },
      { label: "Confidence check", note: "is this reliable?" },
      { label: "Vision model", note: "only if confidence is low", conditional: true },
      { label: "Fact with source", note: "linked to the page" },
    ],
    tech: ["Python", "LangGraph", "ChromaDB", "Vision VLMs"],
  },
  {
    title: "Contract Assistant AI",
    summary:
      "Answers questions about legal documents from the retrieved clauses, using query transformation and re-ranking.",
    metric: "75%",
    metricLabel: "better context precision",
    problem:
      "Answers about a contract have to come from its actual clauses, so finding the right ones matters more than fluent writing.",
    approach:
      "Each question is rewritten as several search queries and matched against a Pinecone index. A cross-encoder then re-ranks the results, and only the best clauses reach the model.",
    result: "Context precision improved by 75%, with answers grounded in the retrieved clauses.",
    steps: [
      { label: "Question", note: "in plain language" },
      { label: "Query transformation", note: "several rewordings" },
      { label: "Vector search", note: "Pinecone" },
      { label: "Re-ranking", note: "best clauses first" },
      { label: "Grounded answer", note: "from real clauses" },
    ],
    tech: ["LangChain", "Pinecone", "RAG"],
    code: "https://github.com/GetachewAbebe/Legal_Contract_Advisor_RAG_AI",
  },
  {
    title: "Athena, autonomous meeting participant",
    summary:
      "A browser agent that joins meetings, captures audio and returns structured decisions checked against the transcript.",
    metric: "<30 s",
    metricLabel: "transcription latency",
    problem: "Decisions made in a meeting are only useful if they are captured accurately and quickly.",
    approach:
      "A containerized browser agent joins the call and captures lossless audio, splitting it by voice activity. Pydantic validation checks the extracted decisions against the transcript.",
    result: "Transcription in under 30 seconds, delivered as structured decision matrices.",
    steps: [
      { label: "Join meeting", note: "Playwright in Docker" },
      { label: "Capture audio", note: "lossless" },
      { label: "Split by voice", note: "activity detection" },
      { label: "Transcribe", note: "under 30 seconds" },
      { label: "Validated decisions", note: "checked against transcript" },
    ],
    tech: ["Playwright", "Docker", "GCP", "Pydantic"],
  },
];

export const film = {
  title: "Heritage Short, an AI film pipeline",
  text: "Turns a storyboard into a narrated Amharic short film using AI-generated images, speech and music. It regenerates only what changed, recovers from crashes without repeating work, and logs the cost of every model call.",
  tech: ["Python", "Gemini TTS", "FLUX.2", "ACE-Step", "FFmpeg"],
  image: "./heritage-short.webp",
  imageAlt: "AI-generated frame from the film: a smiling Ethiopian grandmother",
  code: "https://github.com/GetachewAbebe/AI_Content_Generation",
  video: "https://github.com/GetachewAbebe/AI_Content_Generation/blob/main/outputs/final/film.horizontal.mp4",
};

/** Work for EthSwitch, shown first. */
export const currentProjects = [
  {
    title: "Real-time fraud detection",
    text: "Shadow-mode deployment of an open-source fraud engine, stress-tested on simulated payment traffic, plus evaluation of LightGBM models exported to ONNX.",
    tech: ["LightGBM", "ONNX", "Docker"],
  },
  {
    title: "Agentic platform assistant",
    text: "Answers questions about billing and lending platforms, combining hybrid RAG with read-only tools for transaction status, biller lookups and dispute tracking.",
    tech: ["LangGraph", "Hybrid RAG", "Tool calling"],
  },
];

export const moreProjects = [
  {
    title: "Video customer support agent",
    text: "A live video assistant that joins a digital persona and voice synthesis to a grounded knowledge base with sub-second retrieval.",
    tech: ["Tavus", "ElevenLabs", "RAG"],
  },
];

export const jobs = [
  {
    role: "AI Engineer / Data Scientist",
    company: "Relevance Lab (client: EthSwitch)",
    period: "Apr 2026 – Present",
    tech: ["LangGraph", "RAG", "n8n", "REST APIs", "Docker", "LightGBM", "ONNX"],
    type: "Contract",
    highlights: [
      "Architected a LangGraph assistant for the Central Billing and Shared Lending Platforms, combining hybrid RAG with secure, read-only tool calls.",
      "Automated scheduled billing cutoffs across distributed services with n8n and REST APIs, removing manual intervention.",
      "Engineered a shadow-mode deployment of an open-source fraud engine and stress-tested its scoring on simulated payment traffic.",
      "Led testing and ML evaluation for a fraud management module, including LightGBM models exported to ONNX.",
    ],
  },
  {
    role: "AI Engineer",
    company: "DeepLearningIntelligence",
    period: "Apr 2025 – Sep 2025",
    tech: ["Playwright", "Docker", "Pydantic", "RAG", "Tavus", "ElevenLabs"],
    type: "Remote contract",
    highlights: [
      "Architected Project Athena, a containerized browser agent that captures lossless meeting audio and validates its output against the transcript.",
      "Built a multimodal video support agent on Tavus and ElevenLabs with a sub-second, grounded RAG knowledge base.",
    ],
  },
  {
    role: "AI Researcher",
    company: "BETiN",
    period: "Apr 2022 – Mar 2026",
    tech: ["Python", "LangChain", "LLMs", "Computer Vision"],
    type: "Full time",
    highlights: [
      "Engineered a customer feedback engine for topic modeling, sentiment classification and root-cause extraction with LangChain and LLMs.",
      "Trained and evaluated a deep convolutional network that identifies crop damage from raw imagery.",
    ],
  },
  {
    role: "Junior AI Researcher",
    company: "BETiN",
    period: "Apr 2017 – Sep 2019",
    tech: ["Python", "OpenCV", "Computer Vision"],
    type: "Full time",
    highlights: [
      "Prepared balanced image datasets across 30+ crop disease categories with OpenCV augmentation pipelines.",
      "Built Python preprocessing and feature extraction for biological sequence data.",
    ],
  },
  {
    role: "Software Engineer",
    company: "MiNT",
    period: "Apr 2015 – Mar 2017",
    tech: ["Scikit-learn", "SQL", "Tableau"],
    type: "Full time",
    highlights: [
      "Built a scikit-learn tool that predicts crop yields from rainfall, soil temperature and past harvest records.",
      "Combined records from regional offices into a single SQL database feeding Tableau dashboards.",
    ],
  },
];

export const education = [
  {
    title: "Intensive Training in AI, ML and Data Engineering",
    school: "10 Academy",
    period: "Feb 2024 – Oct 2024",
  },
  { title: "MSc in Information Systems", school: "Addis Ababa University", period: "Oct 2019 – Mar 2022" },
  { title: "BSc in Information Technology", school: "Hawassa University", period: "Oct 2010 – Jul 2014" },
];

export const achievements = [
  { value: "~80%", text: "lower vision-model processing cost", source: "Document Intelligence Refinery" },
  { value: "75%", text: "better context precision", source: "Contract Assistant AI" },
  { value: "<30 s", text: "meeting transcription latency", source: "Project Athena" },
  { value: "85%", text: "accuracy predicting crop harvest yields", source: "MiNT" },
];
