export const skillGroups = [
  {
    id: "primary",
    title: "Primary skills",
    description:
      "The tools and methods I want to use in data analyst and data scientist roles. These are listed without scores or expert labels.",
    categories: [
      {
        title: "Programming",
        prominent: true,
        items: [
          { name: "Python", icon: "Code2" },
          { name: "SQL", icon: "Database" },
        ],
      },
      {
        title: "Data analytics",
        prominent: true,
        items: [
          { name: "Pandas", icon: "Table2" },
          { name: "NumPy", icon: "Grid3x3" },
          { name: "Excel", icon: "Sheet" },
          { name: "Power BI", icon: "PieChart" },
          { name: "Data Cleaning", icon: "Filter" },
          { name: "Exploratory Data Analysis", icon: "Search" },
          { name: "Data Visualization", icon: "BarChart3" },
          { name: "Statistical Analysis", icon: "Sigma" },
        ],
      },
      {
        title: "Machine learning",
        prominent: true,
        items: [
          { name: "Scikit-learn", icon: "Boxes" },
          { name: "Regression", icon: "TrendingUp" },
          { name: "Classification", icon: "Tags" },
          { name: "Decision Trees", icon: "GitBranch" },
          { name: "Random Forest", icon: "Trees" },
          { name: "XGBoost", icon: "Zap" },
          { name: "Feature Engineering", icon: "SlidersHorizontal" },
          { name: "Model Evaluation", icon: "Scale" },
        ],
      },
      {
        title: "Visualization",
        prominent: false,
        items: [
          { name: "Matplotlib", icon: "LineChart" },
          { name: "Seaborn", icon: "Spline" },
          { name: "Power BI", icon: "PieChart" },
        ],
      },
    ],
  },
  {
    id: "complementary",
    title: "Complementary skills",
    description:
      "Supporting tools I use while building and sharing analysis. They sit beside the primary skill set.",
    categories: [
      {
        title: "Toolbox",
        prominent: false,
        items: [
          { name: "MongoDB", icon: "Database" },
          { name: "MySQL", icon: "DatabaseZap" },
          { name: "Git", icon: "GitBranch" },
          { name: "GitHub", icon: "Github" },
          { name: "Streamlit", icon: "AppWindow" },
          { name: "Jupyter Notebook", icon: "NotebookPen" },
          { name: "VS Code", icon: "SquareCode" },
          { name: "Basic web development concepts", icon: "Globe" },
        ],
      },
    ],
  },
];
