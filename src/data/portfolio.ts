// All section content lives here. Edit this file to update the site.
// Source: Curriculum_Vitae/src/data/cv.json and the GitHub profile README.

// Files in public/ need "./" addresses, so they work under /Portfolio/ on GitHub Pages.
export const cvFile = "./Getachew_Abebe_CV.pdf";

export const links = {
  email: "gechachin@gmail.com",
  linkedin: "https://www.linkedin.com/in/getachewabebea/",
  github: "https://github.com/GetachewAbebe",
  medium: "https://medium.com/@getachewabebe",
};

export const about = [
  "I build AI systems that have to be right: assistants that answer from real documentation, agents that call tools within strict limits, and pipelines that show where every extracted fact came from.",
  "I'm currently an AI Engineer with Relevance Lab, delivering AI solutions for EthSwitch in Addis Ababa. My background spans 11+ years in AI and software, from agricultural data systems and computer vision research to production RAG and fraud detection.",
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

export const featuredProject = {
  title: "Heritage Short, an AI film pipeline",
  text: "Turns a storyboard into a narrated Amharic short film using AI-generated images, speech and music. It regenerates only what changed, recovers from crashes without repeating work, and logs the cost of every model call.",
  tech: ["Python", "Gemini TTS", "FLUX.2", "ACE-Step", "FFmpeg"],
  image: "./heritage-short.jpg",
  imageAlt: "AI-generated frame from the film: a smiling Ethiopian grandmother",
  code: "https://github.com/GetachewAbebe/AI_Content_Generation",
  film: "https://github.com/GetachewAbebe/AI_Content_Generation/blob/main/outputs/final/film.horizontal.mp4",
};

export type Project = {
  title: string;
  text: string;
  result?: string;
  tech: string[];
  code?: string;
};

export const projects: Project[] = [
  {
    title: "Document Intelligence Refinery",
    text: "Extracts facts from complex PDFs and links each one to its place on the page. Vision models are used only when confidence is low.",
    result: "~80% lower vision-model cost",
    tech: ["Python", "LangGraph", "ChromaDB", "Vision VLMs"],
  },
  {
    title: "Contract Assistant AI",
    text: "Answers questions about legal documents from the retrieved clauses, using query transformation and multi-stage re-ranking.",
    result: "75% better context precision",
    tech: ["LangChain", "Pinecone", "RAG"],
    code: "https://github.com/GetachewAbebe/Legal_Contract_Advisor_RAG_AI",
  },
  {
    title: "Athena, autonomous meeting participant",
    text: "A browser agent that joins meetings, captures audio and returns structured decisions checked against the transcript.",
    result: "Under 30 s transcription latency",
    tech: ["Playwright", "Docker", "GCP", "Pydantic"],
  },
  {
    title: "Agentic platform assistant",
    text: "Answers questions about billing and lending platforms, combining hybrid RAG with read-only tools for transaction status, biller lookups and dispute tracking.",
    tech: ["LangGraph", "Hybrid RAG", "Tool calling"],
  },
  {
    title: "Real-time fraud detection",
    text: "Shadow-mode deployment of an open-source fraud engine, stress-tested on simulated payment traffic, plus evaluation of LightGBM models exported to ONNX.",
    tech: ["LightGBM", "ONNX", "Docker"],
  },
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
