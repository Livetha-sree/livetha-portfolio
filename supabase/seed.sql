-- ============================================================================
-- Livetha Sree Portfolio — Idempotent Initial Seed Data
-- Safe to run multiple times without creating duplicate rows.
-- ============================================================================

-- 1. Profile
insert into public.profile (
  id, name, monogram, headline, subtitle, hero_description,
  photo_url, github_url, linkedin_url, email
)
values (
  1,
  'Livetha Sree',
  'LS',
  'AI & Data Science Graduate',
  'Analytics & Machine Learning Enthusiast',
  'I enjoy transforming raw data into meaningful insights, uncovering patterns through statistical analysis, and developing intelligent solutions using machine learning.',
  '/images/profile.jpg',
  'https://github.com/Livetha-sree',
  'https://linkedin.com/in/livetha-sree-0651a0279',
  'srilevetha@gmail.com'
)
on conflict (id) do nothing;

-- 2. Projects (GreenAI & DayWise published; LinguaSpeak & COVID-19 Dashboard as drafts awaiting verification)
insert into public.projects (
  slug, title, category, filter_group, short_description, detailed_description,
  technologies, github_url, demo_url, featured, published, verified, status, display_order
)
values
  (
    'greenai',
    'GreenAI – CO₂ Emission Estimator',
    'Data Science | Machine Learning',
    'Machine Learning',
    'An intelligent application that estimates carbon emissions associated with daily digital and energy usage using a trained Random Forest Regression model.',
    'GreenAI estimates carbon emissions associated with daily digital and energy usage using a trained Random Forest Regression model in Scikit-learn, presented through a Streamlit interface with dataset preprocessing, prediction history, actual-versus-predicted visualization, feature importance visualization, and eco-friendly recommendations.',
    array['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Random Forest Regression', 'Streamlit', 'Matplotlib', 'Seaborn'],
    'https://github.com/Livetha-sree/GreenAI-Co2-Emission-Estimator',
    null,
    true,
    true,
    true,
    'Completed',
    1
  ),
  (
    'daywise',
    'DayWise – Intelligent Daily Planning System',
    'Python | Application Development | Scheduling',
    'Applications',
    'A desktop-based personal planning application designed to organize daily tasks, routines and commitments into structured schedules while supporting progress tracking and planning history.',
    'DayWise is a Python desktop planning application built with Tkinter and JSON persistence. It includes a Home dashboard, Plan My Day, Today''s Plan, History, Tasks, Routines, Memory, Search, scheduled task summaries, and quick actions.',
    array['Python', 'Tkinter', 'JSON', 'Scheduling Algorithms'],
    'https://github.com/Livetha-sree/Daywise',
    null,
    true,
    true,
    true,
    'Completed',
    2
  ),
  (
    'linguaspeak',
    'LinguaSpeak – Multilingual PDF-to-Speech Translator',
    'AI | Language Processing | Application Development',
    'Language & AI',
    'Details for this project are awaiting verification. Functionality, technology, and links will be published after they are confirmed.',
    'LinguaSpeak is a multilingual PDF-to-speech translator project. Verified implementation details, technology stack, and repository links will be published once finalized.',
    array[]::text[],
    null,
    null,
    false,
    false,
    false,
    'Awaiting verification',
    3
  ),
  (
    'covid-dashboard',
    'COVID-19 Monitoring & Impact Analysis Dashboard',
    'Data Analytics | Visualization',
    'Analytics',
    'Details for this dashboard are awaiting verification. Datasets, visuals, and functionality will be published after they are confirmed.',
    'This case study is reserved for the COVID-19 Monitoring & Impact Analysis Dashboard. Verified dataset details, visualizations, and links will be published once finalized.',
    array[]::text[],
    null,
    null,
    false,
    false,
    false,
    'Awaiting verification',
    4
  )
on conflict (slug) do nothing;

-- 3. Skills
insert into public.skills (name, category, icon, visible, display_order)
values
  ('Python', 'Programming Languages', 'Code2', true, 1),
  ('SQL', 'Programming Languages', 'Database', true, 2),

  ('Pandas', 'Data Analytics', 'Table2', true, 1),
  ('NumPy', 'Data Analytics', 'Grid3x3', true, 2),
  ('Excel', 'Data Analytics', 'Sheet', true, 3),
  ('Power BI', 'Data Analytics', 'PieChart', true, 4),
  ('Data Cleaning', 'Data Analytics', 'Filter', true, 5),
  ('Exploratory Data Analysis', 'Data Analytics', 'Search', true, 6),
  ('Data Visualization', 'Data Analytics', 'BarChart3', true, 7),
  ('Statistical Analysis', 'Data Analytics', 'Sigma', true, 8),

  ('Scikit-learn', 'Machine Learning', 'Boxes', true, 1),
  ('Regression', 'Machine Learning', 'TrendingUp', true, 2),
  ('Classification', 'Machine Learning', 'Tags', true, 3),
  ('Decision Trees', 'Machine Learning', 'GitBranch', true, 4),
  ('Random Forest', 'Machine Learning', 'Trees', true, 5),
  ('XGBoost', 'Machine Learning', 'Zap', true, 6),
  ('Feature Engineering', 'Machine Learning', 'SlidersHorizontal', true, 7),
  ('Model Evaluation', 'Machine Learning', 'Scale', true, 8),

  ('Matplotlib', 'Data Visualization', 'LineChart', true, 1),
  ('Seaborn', 'Data Visualization', 'Spline', true, 2),
  ('Power BI', 'Data Visualization', 'PieChart', true, 3),

  ('MongoDB', 'Databases', 'Database', true, 1),
  ('MySQL', 'Databases', 'DatabaseZap', true, 2),

  ('Git', 'Development Tools', 'GitBranch', true, 1),
  ('GitHub', 'Development Tools', 'Github', true, 2),
  ('Streamlit', 'Development Tools', 'AppWindow', true, 3),
  ('Jupyter Notebook', 'Development Tools', 'NotebookPen', true, 4),
  ('VS Code', 'Development Tools', 'SquareCode', true, 5),

  ('Basic web development concepts', 'Complementary Skills', 'Globe', true, 1)
on conflict (name, category) do nothing;
