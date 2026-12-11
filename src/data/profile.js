/**
 * Personal details for the whole site.
 * Update this file when links, the photograph, or the resume change.
 * Leave a field empty rather than adding an unverified claim.
 */
export const profile = {
  name: "Livetha Sree",
  monogram: "LS",
  headline: "AI & Data Science Graduate",
  subtitle: "Analytics & Machine Learning Enthusiast",
  description:
    "I enjoy transforming raw data into meaningful insights, uncovering patterns through statistical analysis, and developing intelligent solutions using machine learning.",
  careerTargets: [
    "Data Analyst",
    "Data Scientist",
    "Junior Data Scientist",
    "AI / Machine Learning entry-level roles",
  ],
  education: {
    degree: "B.Tech – Artificial Intelligence and Data Science",
    college: "Kalignar Karunanidhi Institute of Technology, Coimbatore",
    batch: "2022–2026",
  },
  photo: {
    src: "/images/profile.jpg",
    alt: "Professional photograph of Livetha Sree",
    available: true,
  },
  resume: {
    path: "/documents/Livetha-Sree-Resume.pdf",
    available: true,
  },
  social: {
    github: "https://github.com/Livetha-sree",
    linkedin: "https://linkedin.com/in/livetha-sree-0651a0279",
    email: "srilevetha@gmail.com",
  },
  about: {
    introduction: [
      "I am Livetha Sree, an AI and Data Science graduate from Kalignar Karunanidhi Institute of Technology, Coimbatore. I completed a B.Tech in Artificial Intelligence and Data Science with the 2022–2026 batch.",
      "I enjoy transforming raw data into meaningful insights, uncovering patterns through statistical analysis, and developing intelligent solutions using machine learning.",
    ],
    analytics:
      "I am interested in the practical side of analytics: cleaning messy data, exploring it carefully, summarizing it with statistics, and presenting it so a decision is easier to see. Pandas, NumPy, Excel, and Power BI are the tools I use for that work.",
    machineLearning:
      "I am interested in supervised learning that stays explainable. That includes regression and classification, decision trees, random forest, XGBoost, feature engineering, and model evaluation. GreenAI is the project where I applied random forest regression to estimate CO₂ emissions from usage inputs.",
    objectives:
      "I am looking for entry-level roles where analysis and modeling are part of the daily work: Data Analyst, Data Scientist, Junior Data Scientist, and related AI or machine learning positions.",
    approach: [
      "I start from the question the data is supposed to answer.",
      "I clean and explore before I model, and I use statistical summaries and visuals to see whether a pattern is real.",
      "I choose a model when prediction or estimation is actually needed, then check the result against the original question.",
    ],
    learning: [
      "My formal path is the B.Tech in Artificial Intelligence and Data Science at Kalignar Karunanidhi Institute of Technology, Coimbatore, batch 2022–2026.",
      "Currently, I am pursuing a Data Science internship at Irohub Infotech alongside projects including GreenAI, a machine learning application for CO₂ estimation, and DayWise, a desktop planning system.",
    ],
  },
};

export function mailtoHref(email) {
  return email ? `mailto:${email}` : "";
}
