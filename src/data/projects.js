/**
 * Project content and links live here.
 * Card components read this file, so a new URL does not require a component edit.
 * Leave repository and demo as null until the link is real.
 */

const greenAiStack = [
  "Python",
  "Pandas",
  "NumPy",
  "Scikit-learn",
  "Random Forest Regression",
  "Streamlit",
  "Matplotlib",
  "Seaborn",
];

export const projects = [
  {
    slug: "greenai",
    title: "GreenAI – CO₂ Emission Estimator",
    category: "Data Science | Machine Learning",
    filterGroup: "Machine Learning",
    status: "Completed",
    verified: true,
    featured: true,
    summary:
      "An intelligent application that estimates carbon emissions associated with daily digital and energy usage using a trained Random Forest Regression model.",
    technologies: greenAiStack,
    repository: "https://github.com/Livetha-sree/GreenAI-Co2-Emission-Estimator",
    demo: null,
    image: null,
    sections: [
      {
        heading: "Project overview",
        paragraphs: [
          "GreenAI estimates carbon emissions associated with daily digital and energy usage. The estimate comes from a trained Random Forest Regression model, and the application is presented through a Streamlit interface.",
        ],
      },
      {
        heading: "Objectives",
        paragraphs: [
          "The project brings dataset preparation, model training, and an interactive estimate into one application so a person can enter usage inputs and see an emission estimate with supporting views.",
        ],
      },
      {
        heading: "Methodology",
        paragraphs: [
          "The implemented workflow covers dataset preprocessing and training a Random Forest Regression model in Scikit-learn. Pandas and NumPy support the data handling around that model.",
        ],
        bullets: [
          "Dataset preprocessing",
          "Random Forest model training",
          "CO₂ emission prediction from digital and energy usage inputs",
        ],
      },
      {
        heading: "Model development",
        paragraphs: [
          "The estimator is a Random Forest Regression model. After preprocessing, it is trained in Scikit-learn and used to estimate CO₂ emissions from digital and energy usage inputs.",
        ],
      },
      {
        heading: "Results and evaluation",
        paragraphs: [
          "Recorded evaluation scores are not published yet. The application includes an actual-versus-predicted view and a feature importance view, and those scores can be added here once they are ready to share.",
        ],
      },
      {
        heading: "Application behavior",
        paragraphs: [
          "After a prediction, the interface keeps a history and shows the views listed below. Quantitative scores such as error or R² are not published here until they are added from the project records.",
        ],
        bullets: [
          "Prediction history",
          "Actual-versus-predicted visualization",
          "Feature importance visualization",
          "Eco-friendly recommendations",
          "Streamlit interface",
        ],
      },
      {
        heading: "Visualizations",
        paragraphs: [
          "Matplotlib and Seaborn are part of the stack used for the actual-versus-predicted view and the feature importance view. Those charts live in the application. This page does not reproduce them with stand-in numbers.",
        ],
      },
      {
        heading: "Technology stack",
        paragraphs: ["The project uses the following tools."],
        bullets: greenAiStack,
      },
    ],
  },
  {
    slug: "daywise",
    title: "DayWise – Intelligent Daily Planning System",
    category: "Python | Application Development | Scheduling",
    filterGroup: "Applications",
    status: "Completed",
    verified: true,
    featured: true,
    summary:
      "A desktop-based personal planning application designed to organize daily tasks, routines and commitments into structured schedules while supporting progress tracking and planning history.",
    technologies: ["Python", "Tkinter", "JSON", "Scheduling Algorithms"],
    repository: "https://github.com/Livetha-sree/Daywise",
    demo: null,
    image: null,
    sections: [
      {
        heading: "Project overview",
        paragraphs: [
          "DayWise is a desktop planning application. It organizes daily tasks, routines, and commitments into structured schedules, and it keeps progress tracking and planning history with that schedule.",
        ],
      },
      {
        heading: "Objectives",
        paragraphs: [
          "The application is meant to turn a loose set of tasks and routines into a schedule a person can follow, review, and look back on.",
        ],
      },
      {
        heading: "Application structure",
        paragraphs: [
          "The interface is a Python desktop application built with Tkinter. Plans are stored as JSON. Scheduling algorithms turn tasks, routines, and commitments into a structured day.",
        ],
        bullets: [
          "Home dashboard",
          "Plan My Day",
          "Today's Plan",
          "History",
          "Tasks",
          "Routines",
          "Memory",
          "Search",
          "Scheduled task summaries",
          "Quick actions",
        ],
      },
      {
        heading: "Scheduling logic",
        paragraphs: [
          "The planner treats fixed events and routines as anchors, then places flexible tasks into open time without overlapping those anchors. Natural-language instructions can describe the day, and a missing time is clarified before the schedule is built.",
        ],
      },
      {
        heading: "Task management",
        paragraphs: [
          "Today's plan can record a task as completed, in progress, or not completed. Confirmed plans and past days stay available for review, along with tasks, routines, memory, and search.",
        ],
      },
      {
        heading: "Technical architecture",
        paragraphs: [
          "DayWise is a local desktop system: a Tkinter interface, scheduling logic, and JSON files for persistence. There is no hosted demo yet, so the working entry point is the repository.",
        ],
      },
      {
        heading: "Technology stack",
        paragraphs: ["The project uses the following tools."],
        bullets: ["Python", "Tkinter", "JSON", "Scheduling Algorithms"],
      },
    ],
  },
  {
    slug: "linguaspeak",
    title: "LinguaSpeak – Multilingual PDF-to-Speech Translator",
    category: "AI | Language Processing | Application Development",
    filterGroup: "Language & AI",
    status: "Awaiting verification",
    verified: false,
    featured: false,
    summary:
      "Details for this project are awaiting verification. Functionality, technology, and links will be published after they are confirmed.",
    technologies: [],
    repository: null,
    demo: null,
    image: null,
    sections: [
      {
        heading: "Project overview",
        paragraphs: [
          "LinguaSpeak is a multilingual PDF-to-speech translator project. Verified implementation details, technology stack, and repository links will be published once finalized.",
        ],
      },
    ],
  },
  {
    slug: "covid-dashboard",
    title: "COVID-19 Monitoring & Impact Analysis Dashboard",
    category: "Data Analytics | Visualization",
    filterGroup: "Analytics",
    status: "Awaiting verification",
    verified: false,
    featured: false,
    summary:
      "Details for this dashboard are awaiting verification. Datasets, visuals, and functionality will be published after they are confirmed.",
    technologies: [],
    repository: null,
    demo: null,
    image: null,
    sections: [
      {
        heading: "Project overview",
        paragraphs: [
          "This case study is reserved for the COVID-19 Monitoring & Impact Analysis Dashboard. Verified dataset details, visualizations, and links will be published once finalized.",
        ],
      },
    ],
  },
];

export function getProject(slug) {
  return projects.find((project) => project.slug === slug);
}

export function getFilterGroups() {
  return ["All", ...new Set(projects.map((project) => project.filterGroup))];
}
