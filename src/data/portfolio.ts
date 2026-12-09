import type { Portfolio } from "@/types/portfolio";

const projectStack = ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn", "Jupyter Notebook"] as const;

export const portfolio: Portfolio = {
  name: "Shireen Khan",
  givenName: "Shireen",
  familyName: "Khan",
  initials: "SK",
  role: "Data Scientist",
  disciplines: ["Machine Learning", "AI", "Data Analytics"],
  introduction: "Aspiring data scientist working in education, with hands-on experience in exploratory analysis, predictive modeling, and data visualization.",
  profile: [
    "I work with datasets from preprocessing and exploration through visualization, modeling, and evaluation. Alongside my work in education, I’m pursuing a Professional Certification in Data Science at Boston University.",
    "My goal is to apply data science and AI to real-world problems, using analysis and machine learning to make insights actionable and support better decisions.",
  ],
  focusAreas: ["Data Science", "Machine Learning", "Artificial Intelligence", "Data Analytics", "Predictive Modeling", "Data Visualization"],
  location: { city: "Kolkata", country: "India", countryCode: "IN" },
  contact: {
    email: "hishireen21@gmail.com",
    phone: "+91-8910864349",
    linkedIn: "https://www.linkedin.com/in/shireen-khan-86787a264",
    github: "https://github.com/hishireen21-lab",
  },
  experience: {
    organization: "First Quadrant Lab",
    role: "Data Scientist / Data Analytics Professional",
    period: "Present",
    responsibilities: [
      "Analyze educational and operational datasets to inform administrative and academic decisions.",
      "Prepare analytical reports and maintain accurate records with attention to data quality and integrity.",
      "Identify trends and patterns to support operational improvements, educational initiatives, and program evaluation.",
      "Collaborate with stakeholders to translate requirements into actionable analytical insights.",
      "Apply data-driven problem solving to improve processes, reporting, and decision support.",
    ],
  },
  skillGroups: [
    { title: "Programming", items: ["Python", "SQL"] },
    { title: "Data Science & Machine Learning", items: ["Data Cleaning", "Exploratory Data Analysis (EDA)", "Feature Engineering", "Supervised & Unsupervised Learning", "Classification", "Regression", "Model Evaluation", "Predictive Analytics"] },
    { title: "Libraries", items: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Scikit-learn"] },
    { title: "Business Intelligence & Visualization", items: ["Power BI", "Tableau", "Microsoft Excel", "Data Storytelling", "Dashboard Development"] },
    { title: "Databases", items: ["MySQL", "SQL Server"] },
    { title: "Tools", items: ["Jupyter Notebook", "Git", "GitHub", "VS Code", "Streamlit", "Machine Learning Pipelines"] },
  ],
  projects: [
    {
      title: "Fraud Detection System", domain: "Financial classification", art: "security",
      overview: "Built a Random Forest classifier for fraud detection, evaluated it with classification metrics, and implemented an interactive Streamlit application.",
      methods: ["Random Forest", "Classification metrics", "Model evaluation"],
      technologies: [...projectStack, "Streamlit"],
      repoUrl: "https://github.com/hishireen21-lab/fraud-detection-project",
      previewImage: {
        src: "/images/projects/fraud-correlation-heatmap.png",
        alt: "Feature correlation heatmap from the Fraud Detection System Jupyter notebook",
        caption: "Notebook output · Feature correlation matrix (amount, balances, isFraud)",
      },
    },
    {
      title: "Bitcoin Price Forecasting", domain: "Time-series forecasting", art: "forecast",
      overview: "Compared statistical and machine learning models for Bitcoin price forecasting using walk-forward validation.",
      methods: ["ARIMA", "SARIMA", "Prophet", "Gradient Boosting", "LSTM", "Walk-forward validation"],
      technologies: projectStack,
      previewImage: {
        src: "/images/projects/bitcoin-lstm-forecast.png",
        alt: "LSTM actual vs predicted Bitcoin prices chart from notebook output",
        caption: "Notebook output · LSTM actual vs. predicted Bitcoin price trajectory",
      },
    },
    {
      title: "Osteoporosis Risk Prediction", domain: "Healthcare ML", art: "health",
      overview: "Explored and visualized data for osteoporosis risk prediction, then evaluated competing models to select a final model.",
      methods: ["Preprocessing", "Exploratory data analysis", "Visualization", "Model comparison and evaluation"],
      technologies: projectStack,
    },
    {
      title: "Fuel Efficiency Prediction", domain: "Automotive regression", art: "vehicle",
      overview: "Analyzed and visualized features related to fuel efficiency and compared regression algorithms to select a predictive model.",
      methods: ["Feature analysis", "Visualization", "Regression", "Model comparison"],
      technologies: projectStack,
    },
    {
      title: "Fake News Detection", domain: "NLP classification", art: "text",
      overview: "Cleaned text for classification, compared three approaches, and used a confusion matrix to evaluate predictions.",
      methods: ["TF-IDF", "Logistic Regression", "Multinomial Naive Bayes", "Linear SVM", "Confusion matrix"],
      technologies: projectStack,
    },
    {
      title: "NYC Shootings Cluster Analysis", domain: "Advanced analytics", art: "spatial",
      overview: "Explored incident patterns using spatial, temporal, demographic, weapon, and jurisdictional features.",
      methods: ["Visualization", "Clustering-oriented analysis"],
      technologies: projectStack,
    },
    {
      title: "Drone Intelligence System", domain: "AI & predictive analytics", art: "drone",
      overview: "Simulated drone telemetry and used dashboards to present health status, estimated remaining flight time, and battery-consumption predictions.",
      methods: ["Telemetry simulation", "Random Forest anomaly detection", "Battery-consumption prediction", "Flight-time estimation"],
      technologies: projectStack,
    },
  ],
  githubRepositories: [
    {
      name: "fraud-detection-project",
      url: "https://github.com/hishireen21-lab/fraud-detection-project",
      stack: "Jupyter Notebook",
      summary: "Financial fraud classification notebook featuring EDA, correlation heatmaps, and predictive modeling.",
    },
    {
      name: "interactive-sales-performance-profitable-dashboard",
      url: "https://github.com/hishireen21-lab/interactive-sales-performance-profitable-dashboard",
      stack: "Tableau",
      summary: "Interactive Tableau dashboard visualizing sales performance and profitability forecasting.",
    },
    {
      name: "NLP-SENTIMENTS.-BASIC",
      url: "https://github.com/hishireen21-lab/NLP-SENTIMENTS.-BASIC",
      stack: "NLP · Python",
      summary: "Automated natural language processing pipeline classifying text into positive, negative, or neutral sentiments.",
    },
    {
      name: "nmovie-recommendation",
      url: "https://github.com/hishireen21-lab/nmovie-recommendation",
      stack: "Jupyter Notebook",
      summary: "Machine learning movie recommendation system built using the TMDB credits dataset.",
    },
    {
      name: "telecom-churn",
      url: "https://github.com/hishireen21-lab/telecom-churn",
      stack: "Supervised ML",
      summary: "End-to-end telecom customer churn prediction with EDA, feature scaling, GridSearchCV, and evaluation.",
    },
    {
      name: "classifying-network-traffic-flow",
      stack: "Cybersecurity · ML",
      summary: "DDoS & network traffic flow classification comparing Decision Tree, Random Forest, Extra Trees, Voting Ensemble, and XGBoost.",
    },
  ],
  additionalProjects: [
    "AI Voice Assistant", "Alexa-Style Assistant", "ChatGPT-Style Assistant", "Ask Google-Style Assistant",
    "Jupyter Copilot", "AI Story Teller", "Spelling Checker", "Truecaller-Style AI System",
    "3D Drone Design", "Aircraft Model & Simulation", "Drone Software Architecture", "SolidWorks & Simulink research",
  ],
  education: [
    { institution: "Boston University", qualification: "Professional Certification in Data Science", period: "Expected 2026" },
    { institution: "Acharya Jagadish College", qualification: "Bachelor’s Degree", period: "2023" },
  ],
  achievements: [
    "Built end-to-end machine learning projects spanning preprocessing, visualization, modeling, evaluation, and presentation.",
    "Developed practical experience with Power BI and Tableau for analytics and dashboards.",
  ],
  softSkills: ["Analytical Thinking", "Problem Solving", "Critical Thinking", "Data Storytelling", "Communication", "Team Collaboration", "Attention to Detail", "Time Management", "Continuous Learning", "Research & Innovation"],
};

export const locationLabel = `${portfolio.location.city}, ${portfolio.location.country}`;
