export type Role = {
  company: string;
  title: string;
  location: string;
  period: string;
  tools: string[];
  bullets: string[];
};

export const experience: Role[] = [
  {
    company: "Gameplay, Inc.",
    title: "AI/ML & Database Engineer (Intern)",
    location: "San Francisco, CA",
    period: "Jan 2026 – Sep 2026",
    tools: ["Python", "SQL", "PostgreSQL", "MongoDB", "ETL", "Schema Validation", "Model Evaluation"],
    bullets: [
      "Built the pipeline that parses, cleans and schema-validates raw, inconsistent source data into production.",
      "Owned the SQL and document-store layer behind a live feature, serving structured and unstructured inputs through one access path.",
      "Scored each model iteration against labeled ground truth.",
      "Added validation that made a class of silent errors unshippable.",
      "Monitored deployed model behavior to catch regressions before users did.",
    ],
  },
  {
    company: "Unnati Informatics LLP",
    title: "AI Software Developer",
    location: "Ahmedabad, India",
    period: "Jan 2025 – Jun 2025",
    tools: ["Python", "FastAPI", "RAG", "LLM APIs", "REST APIs", "Azure", "AWS", "Docker", "CI/CD", "Linux"],
    bullets: [
      "Shipped a multilingual, retrieval-grounded LLM assistant on a live university platform, from spec to release.",
      "Kept responses grounded in institutional documents so answers stayed defensible to staff.",
      "Fused vision, speech and language models into one FastAPI service behind documented REST APIs.",
      "Deployed the service to Azure and AWS with CI/CD.",
      "Contributed, as part of a team, to an AI interview platform with lip-sync flagging, phone and person detection and gaze tracking.",
    ],
  },
];
