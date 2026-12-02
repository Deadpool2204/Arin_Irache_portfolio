export const personalInfo = {
  name: "Arin Sadanand Irache",
  title: "Software Engineer & Machine Learning Developer",
  tagline: "Building Intelligent ML Systems & Scalable Web Solutions",
  location: "Kolhapur, Maharashtra, India (416012)",
  phone: "+91 7219271352",
  email: "irachearin@gmail.com",
  github: "https://github.com/Deadpool2204",
  linkedin: "https://www.linkedin.com/in/arin-irache-0aa9b9322",
  portfolioUrl: "https://deadpool2204.github.io/My_Portfolio/",
  resumePath: "/Arin_Irache_Junior_Full_Stack_Developer_Resume.pdf",
  summary: `B.Tech Computer Science graduate specializing in Python development, machine learning, and full-stack web engineering. Experienced in building REST APIs with FastAPI, training and evaluating ML models with Scikit-learn, and developing responsive web applications using PHP, JavaScript, and the MERN stack. Adept at translating business requirements into scalable, well-tested software solutions.`,
  availabilityStatus: "Available for Full-time Roles & Projects"
};

export const educationList = [
  {
    degree: "B.Tech, Computer Science & Engineering",
    institution: "D.Y. Patil Agriculture & Technical University, Talsande, Kolhapur",
    period: "2022 - July 2026",
    score: "CGPA: 8.5 / 10.0",
    details: "Specialized in Artificial Intelligence, Machine Learning algorithms, Data Structures, Software Engineering, and Web Systems."
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Maharashtra State Board",
    period: "2021",
    score: "84.83%",
    details: "Focused on Physics, Chemistry, Mathematics, and Computer Science foundation."
  }
];

export const experienceList = [
  {
    role: "PHP Web Developer Intern",
    company: "Biyani Technology Pvt. Ltd.",
    location: "Kolhapur, India",
    period: "Aug 2025 - Jul 2026",
    bullets: [
      "Developed responsive, cross-browser web pages for client projects using HTML, CSS, Bootstrap, JavaScript, and PHP.",
      "Built PHP backend logic to power dynamic frontend components, enabling real-time content updates on client-facing pages.",
      "Designed web animations and integrated AI-assisted image generation to strengthen UI/UX across projects.",
      "Partnered with cross-functional teams to translate client requirements into on-time, production-ready solutions."
    ],
    tech: ["PHP", "JavaScript", "HTML5/CSS3", "Bootstrap", "MySQL", "UI/UX"]
  },
  {
    role: "Machine Learning Intern",
    company: "Infosys Springboard",
    location: "Remote",
    period: "Feb 2025 - Apr 2025",
    bullets: [
      "Preprocessed and engineered features from real healthcare datasets to prepare them for supervised model training.",
      "Trained and evaluated classification models using accuracy, precision, recall, and validation metrics to benchmark performance.",
      "Applied ethical AI principles when handling sensitive healthcare data throughout the model development lifecycle."
    ],
    tech: ["Python", "Scikit-learn", "Data Preprocessing", "Feature Engineering", "Model Benchmarking"]
  }
];

export const certificationsList = [
  {
    title: "Data Structures & Algorithms using Java",
    issuer: "NPTEL",
    period: "Verified Certificate",
    link: "https://drive.google.com/drive/u/0/folders/128-nCaR54FUwPalzVWlq8oAWKp67Jd9p",
    description: "In-depth certification covering core data structures, algorithmic complexity, graph theory, and dynamic programming."
  },
  {
    title: "Artificial Intelligence",
    issuer: "Infosys Springboard",
    period: "Verified Certificate",
    link: "https://drive.google.com/drive/folders/1uE6VGCfW9S6wkwEKGnNQQFy3kvxLqpUY",
    description: "Specialized training on AI foundational principles, machine learning pipelines, ethics, and neural networks."
  }
];

export const skillCategories = [
  {
    category: "Programming Languages",
    icon: "Code2",
    skills: [
      { name: "Python", level: 92, status: "Advanced" },
      { name: "JavaScript (ES6+)", level: 88, status: "Advanced" },
      { name: "PHP", level: 82, status: "Proficient" }
    ]
  },
  {
    category: "Machine Learning & AI",
    icon: "Brain",
    skills: [
      { name: "Scikit-learn", level: 90, status: "Advanced" },
      { name: "Supervised & Unsupervised ML", level: 88, status: "Advanced" },
      { name: "Computer Vision & CNNs", level: 84, status: "Proficient" },
      { name: "Model Evaluation & Tuning", level: 86, status: "Proficient" },
      { name: "Speech & Voice Recognition", level: 80, status: "Proficient" }
    ]
  },
  {
    category: "Web & API Engineering",
    icon: "Globe",
    skills: [
      { name: "React.js", level: 88, status: "Advanced" },
      { name: "FastAPI & REST APIs", level: 87, status: "Advanced" },
      { name: "HTML5 & CSS3 Animations", level: 92, status: "Advanced" },
      { name: "MERN Stack Integration", level: 82, status: "Proficient" },
      { name: "Bootstrap & Tailwind Layouts", level: 85, status: "Proficient" }
    ]
  },
  {
    category: "Databases & Development Tools",
    icon: "Database",
    skills: [
      { name: "MySQL Database", level: 85, status: "Proficient" },
      { name: "Git & GitHub", level: 90, status: "Advanced" },
      { name: "Postman & API Testing", level: 86, status: "Proficient" },
      { name: "Agile & Collaborative Workflow", level: 88, status: "Advanced" }
    ]
  }
];

export const projectsList = [
  {
    id: "diabetes-detection",
    title: "GlucoSense - Diabetes Detection System",
    repoName: "Diabetes-detection-model-and-web-application",
    category: "Healthcare AI",
    categoryKey: "healthcare",
    featured: true,
    githubUrl: "https://github.com/Deadpool2204/Diabetes-detection-model-and-web-application",
    liveDemo: null,
    badge: "1 Star on GitHub",
    shortDesc: "End-to-end Machine Learning pipeline flagging early diabetes risk from clinical metrics with interactive web interface.",
    fullDesc: "Built an end-to-end machine learning pipeline covering clinical data preprocessing, outlier removal, feature selection, supervised classification model training, and performance benchmarking using accuracy, precision, recall, and ROC-AUC metrics. Deployed the model behind an interactive web interface delivering real-time predictive health insights.",
    techStack: ["Python", "Scikit-learn", "Machine Learning", "FastAPI/Web UI", "Pandas", "NumPy"],
    highlights: [
      "Supervised ML classification pipeline trained on diagnostic medical parameters.",
      "Real-time prediction web interface for immediate risk assessment.",
      "Benchmarked performance metrics for clinical reliability."
    ]
  },
  {
    id: "plant-disease",
    title: "AgriVision - Plant Disease Detection System",
    repoName: "plant-disease-detection-system",
    category: "AgriTech & Vision",
    categoryKey: "vision",
    featured: true,
    githubUrl: "https://github.com/Deadpool2204/plant-disease-detection-system",
    liveDemo: null,
    badge: "Computer Vision",
    shortDesc: "Deep Learning & Computer Vision model trained on 85,000+ leaf images to detect early-stage crop infections.",
    fullDesc: "Developed an intelligent agricultural diagnostic tool that detects plant diseases directly from leaf images. Applied image preprocessing, color channel normalization, data augmentation, and deep learning feature extraction techniques across 85,000+ labeled crop samples to ensure accurate classification across diverse plant species.",
    techStack: ["Python", "Deep Learning", "Computer Vision", "OpenCV", "Scikit-learn", "Image Processing"],
    highlights: [
      "Trained on 85,000+ annotated leaf images.",
      "Early disease identification to safeguard crop yield.",
      "Image augmentation for high accuracy across lighting conditions."
    ]
  },
  {
    id: "data-viz",
    title: "AI Analytics & Data Visualization Platform",
    repoName: "Data-Visualization-Platform",
    category: "Web & Analytics",
    categoryKey: "web",
    featured: true,
    githubUrl: "https://github.com/Deadpool2204/Data-Visualization-Platform",
    liveDemo: null,
    badge: "Full-Stack System",
    shortDesc: "FastAPI & React analytical platform providing real-time data visual charts, interactive dashboards, and REST API telemetry.",
    fullDesc: "Architected a full-stack data exploration portal featuring a high-performance FastAPI Python backend processing analytical datasets and exposing structured RESTful endpoints consumed by an interactive React frontend. Features real-time charting, dataset filtering, and telemetry dashboards.",
    techStack: ["React.js", "FastAPI", "Python", "JavaScript", "REST APIs", "MERN Principles"],
    highlights: [
      "FastAPI REST endpoints for dataset processing.",
      "Dynamic interactive charting with React frontend.",
      "Modular components for ad-hoc data analysis."
    ]
  },
  {
    id: "fetal-ai",
    title: "FetalAI - Maternal & Fetal Health Analytics",
    repoName: "FetalAI-Using-Machine-Learning",
    category: "Healthcare AI",
    categoryKey: "healthcare",
    featured: true,
    githubUrl: "https://github.com/Deadpool2204/FetalAI-Using-Machine-Learning",
    liveDemo: null,
    badge: "Healthcare ML",
    shortDesc: "Machine Learning model classifying fetal health status from cardiotocography data to support preventive maternal care.",
    fullDesc: "Constructed an automated clinical decision support system utilizing machine learning classification algorithms to evaluate fetal heart rate and uterine contraction parameters from cardiotocogram (CTG) examinations, classifying fetal health into normal, suspicious, or pathological states.",
    techStack: ["Python", "Scikit-learn", "Jupyter Notebook", "Supervised Learning", "Classification"],
    highlights: [
      "Multi-class classification for fetal condition risk levels.",
      "Feature engineering from clinical CTG signals.",
      "Focus on ethical AI standards in medical diagnostic workflows."
    ]
  },
  {
    id: "ai-intrusion",
    title: "AI Cybersecurity Intrusion Detection System",
    repoName: "AI--Intrusion-Detection-Sys.",
    category: "AI & Cybersecurity",
    categoryKey: "ai",
    featured: false,
    githubUrl: "https://github.com/Deadpool2204/AI--Intrusion-Detection-Sys.",
    liveDemo: null,
    badge: "Cyber AI",
    shortDesc: "Machine learning threat identification engine parsing network traffic logs to detect anomalies and unauthorized intrusion attempts.",
    fullDesc: "Designed an AI-powered intrusion detection framework capable of monitoring network packet telemetry, identifying irregular access signatures, and classifying malicious network activity using anomaly detection and supervised classifiers.",
    techStack: ["Python", "Machine Learning", "Jupyter Notebook", "Data Analytics", "Network Security"],
    highlights: [
      "Network packet log feature engineering.",
      "Anomaly detection & threat classification algorithms.",
      "Automated warning flags for security incidents."
    ]
  },
  {
    id: "green-classify",
    title: "GreenClassify - Vegetable Image Classification",
    repoName: "Greenclassify-For-Vegetable-Image-Classification",
    category: "AgriTech & Vision",
    categoryKey: "vision",
    featured: false,
    githubUrl: "https://github.com/Deadpool2204/Greenclassify-For-Vegetable-Image-Classification",
    liveDemo: null,
    badge: "Computer Vision",
    shortDesc: "Computer Vision model automatically categorizing vegetable types and quality metrics from camera snapshots.",
    fullDesc: "Built an intelligent computer vision classification model that categorizes diverse vegetable varieties and assesses visual quality markers using deep convolutional neural network features.",
    techStack: ["Python", "Computer Vision", "Jupyter Notebook", "Image Classification", "Scikit-learn"],
    highlights: [
      "Automated produce sorting and identification.",
      "Pretrained image feature extractors for speed and precision.",
      "Agri-commerce inventory applications."
    ]
  },
  {
    id: "small-ai-assistant",
    title: "EchoAI - Smart Voice Assistant",
    repoName: "Small-AI-assistant",
    category: "Voice & Automation",
    categoryKey: "voice",
    featured: false,
    githubUrl: "https://github.com/Deadpool2204/Small-AI-assistant",
    liveDemo: null,
    badge: "Voice Agent",
    shortDesc: "Python-powered voice recognition bot executing voice commands, time queries, web searches, and system automation tasks.",
    fullDesc: "Developed a desktop voice assistant in Python utilizing speech recognition libraries, text-to-speech synthesis (pyttsx3), and control-flow architectures to listen to user voice commands, process natural queries, and trigger automated scripts.",
    techStack: ["Python", "Speech Recognition", "Voice Synthesis (pyttsx3)", "OS Automation"],
    highlights: [
      "Real-time audio stream microphone sampling.",
      "Intent parsing for time reporting and web search execution.",
      "Modular command handler architecture."
    ]
  },
  {
    id: "blood-bridge",
    title: "BloodBridge - Lifesaving Resource Optimization",
    repoName: "BloodBridge_Optimizing_Lifesaving_Resources-",
    category: "Healthcare & Web",
    categoryKey: "web",
    featured: false,
    githubUrl: "https://github.com/Deadpool2204/BloodBridge_Optimizing_Lifesaving_Resources-",
    liveDemo: null,
    badge: "Web Platform",
    shortDesc: "Web portal connecting blood donors, hospitals, and emergency patients with real-time inventory tracking.",
    fullDesc: "Created a responsive web platform intended to optimize emergency blood donor logistics by mapping blood supply availability, matching compatible donor types, and facilitating rapid requests during critical medical emergencies.",
    techStack: ["HTML5", "CSS3", "JavaScript", "Web Design", "UI UX"],
    highlights: [
      "User-friendly emergency blood search interface.",
      "Donor registration and blood availability inventory screens.",
      "Clean accessible interface designed for high-stress situations."
    ]
  },
  {
    id: "smart-waste",
    title: "Smart Waste Management & Sustainability System",
    repoName: "Smart-Waste-Management-Sys.",
    category: "Smart City & IoT",
    categoryKey: "web",
    featured: false,
    githubUrl: "https://github.com/Deadpool2204/Smart-Waste-Management-Sys.",
    liveDemo: null,
    badge: "Smart City",
    shortDesc: "IoT-enabled municipal waste monitoring dashboard tracking fill levels, truck routing, and recycling analytics.",
    fullDesc: "Designed an interactive dashboard concept for smart city logistics that monitors bin fill levels, optimizes waste collection truck routes, and displays community recycling performance metrics.",
    techStack: ["JavaScript", "HTML5", "CSS3", "Interactive UI", "Data Analytics"],
    highlights: [
      "Route optimization visualization for municipal sanitation.",
      "Fill-level telemetry alert cards.",
      "Environmental impact analytical metrics."
    ]
  },
  {
    id: "college-portal",
    title: "Govt. College of Engineering Kolhapur Portal",
    repoName: "gov.-college-of-engineering-kolhapur",
    category: "Web & Institutional",
    categoryKey: "web",
    featured: false,
    githubUrl: "https://github.com/Deadpool2204/gov.-college-of-engineering-kolhapur",
    liveDemo: null,
    badge: "Institutional Portal",
    shortDesc: "Responsive informational web portal built for Government College of Engineering Kolhapur.",
    fullDesc: "Developed a modern, structured academic web interface showcasing engineering department curricula, faculty directories, campus news, and student resource hubs with intuitive navigation.",
    techStack: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    highlights: [
      "Clean academic navigation structure.",
      "Mobile-first responsive CSS styling.",
      "Accessible information architecture."
    ]
  },
  {
    id: "portfolio-v1",
    title: "Arin Irache Portfolio v1",
    repoName: "Portfolio-Arin-Irache",
    category: "Web Applications",
    categoryKey: "web",
    featured: false,
    githubUrl: "https://github.com/Deadpool2204/Portfolio-Arin-Irache",
    liveDemo: null,
    badge: "Web Project",
    shortDesc: "Initial version of Arin's personal portfolio website demonstrating core frontend development skills.",
    fullDesc: "Personal portfolio website built with HTML, CSS, and JavaScript featuring custom section layouts, smooth scroll mechanics, project highlights, and contact information.",
    techStack: ["HTML5", "CSS3", "JavaScript", "Frontend Development"],
    highlights: [
      "Custom CSS typography and layout grids.",
      "Smooth scroll navigation system.",
      "Interactive social link cards."
    ]
  },
  {
    id: "my-portfolio-platform",
    title: "My Portfolio Showcase Platform",
    repoName: "My_Portfolio",
    category: "Web Applications",
    categoryKey: "web",
    featured: false,
    githubUrl: "https://github.com/Deadpool2204/My_Portfolio",
    liveDemo: "https://deadpool2204.github.io/My_Portfolio/",
    badge: "GitHub Pages",
    shortDesc: "GitHub Pages hosted personal developer hub displaying project links, profile summary, and contact channels.",
    fullDesc: "Hosted personal developer hub deployed via GitHub Pages to share live projects, code repositories, resume highlights, and professional social profiles with prospective recruiters.",
    techStack: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
    highlights: [
      "Live continuous deployment on GitHub Pages.",
      "Integrated project links and social handles.",
      "Fast lightweight load performance."
    ]
  }
];
