export const resumeData = {
  personalInfo: {
    name: "Harshit Jha",
    role: "Software Engineer 2 @ Microsoft | Distributed Systems | Azure Cloud Infra",
    location: "Bengaluru",
    email: "harshitjha14@hotmail.com",
    mobile: "8826160804",
    linkedin: "https://www.linkedin.com/in/harshit-jha-33a9541ab",
  },
  education: [
    {
      school: "Delhi Technological University, Delhi, India",
      degree: "B.Tech in Computer Engineering",
      duration: "July 2019 – July 2023",
      gpa: "9.41/10.0"
    },
    {
      school: "Mount Carmel School, Dwarka",
      degree: "Class 12th",
      duration: "2019",
      gpa: "95%"
    },
    {
      school: "Mount Carmel School, Dwarka",
      degree: "Class 10th",
      duration: "2017",
      gpa: "10 GPA"
    }
  ],
  experience: [
    {
      company: "Microsoft",
      location: "Bangalore, India",
      role: "Software Engineer 2",
      duration: "July 2023 – Present",
      description: "Developed and maintained scalable cloud services on Azure Service Fabric managing 40M+ VMs and 20M+ nodes globally. Built a plug-and-play fine-grained authorization library serving 2M+ requests/min per service, totaling 900M+ across Azure. Optimized 125+ distributed workflows including VM lifecycle and disaster recovery, ensuring high availability and fault remediation.",
      techStack: ["C#", ".NET", "Azure", "Service Fabric", "Kubernetes", "Azure DevOps", "Distributed Systems", "Cloud Security", "Authorization"]
    },
    {
      company: "Microsoft",
      location: "Bangalore, India",
      role: "Software Engineer Intern",
      duration: "May 2022 – July 2022",
      description: "Delivered dynamic React components with TypeScript and Redux, enhancing subscription management in Power Pages Admin Tools. Integrated middleware and enabled SharePoint and Power BI connectors for streamlined data access.",
      techStack: ["TypeScript", "React.js", "Redux", "Middleware", "SharePoint", "Power BI", "Agile"]
    },
    {
      company: "Akscellence Info",
      location: "Gurugram, India",
      role: "Software Engineer Intern",
      duration: "Feb 2021 – May 2021",
      description: "Built ML model cutting SLA breaches by 50%, boosting cost efficiency. Supported decisions through simulations and data analytics.",
      techStack: ["Python", "Keras", "K-Means", "Machine Learning", "Data Analytics"]
    }
  ],
  skills: {
    languages: ["C++", "Java", "Python", "C#", "SQL", "JavaScript", "TypeScript", "Objective-C", "R", "React.js", "Go"],
    frameworks: ["Spring Boot", ".NET Core", "Kubernetes", "Azure DevOps", "Kafka", "TensorFlow", "Docker", "Apache Spark", "Prometheus"]
  },
  projects: [
    {
      name: "Ultra-Low Latency Trading System (C++)",
      description: "Engineered high-frequency trading system in C++ for real-time market data and automated execution. Used concurrency, SIMD, and efficient memory handling to reduce latency and scale multi-exchange data feeds.",
      tools: ["C++", "Intel TBB", "Boost", "Eigen", "Multithreading", "Low-Latency Computing", "Performance Tuning"]
    },
    {
      name: "Real-Time Financial Analytics Platform (Java)",
      description: "Developed stock market analytics platform in Java integrating live data via WebSockets and REST APIs. Enhanced accuracy by 27% with Parallel Streams and used Kafka and MySQL for scalable data processing and persistence.",
      tools: ["Java", "Spring Boot", "Kafka", "WebSockets", "MySQL", "JPA", "Concurrent Programming", "Predictive Analytics"]
    }
  ],
  achievements: [
    "Azure Core Culture Award, recognized for exceptional performance and impact (Microsoft, 2025)",
    "Azure Core Impact Award, awarded for excellence in designing the Authorization Library (Microsoft, 2025)"
  ],
  certifications: [
    "Learn python programming masterclass",
    "Generative AI: Introduction to Large Language Models",
    "Build RAG Applications: Get Started",
    "Transforming Business with AI",
    "Agents: Autonomous Efficiency and Decision-Making",
    "Develop Generative AI Applications: Get Started"
  ],
  publications: [
    {
      title: "Performance Analysis of Deep Neural Network for Intrusion Detection Systems",
      link: "https://link.springer.com/chapter/10.1007/978-981-99-3758-5_41",
      abstract: "Intrusion detection system or abbreviated as IDS is an important security system that is used to protect advanced networks used for communication from dangerous threats. These kinds of systems were strategically created to recognize specific rule violations, patterns and signatures. Many great alternatives have been provided by consistent use of machine learning, deep learning algorithms in the subject of network intrusion detection. We can characterize between anomalous and normal behavioral patterns. In this paper, we have done a comparative analysis of our proposed deep learning model with various ML classifiers: Random Forest, Naive Bayesian, Gradient Boosting, Support Vector Machine, Decision Tree, and Logistic Regression. We used Accuracy, Precision and Recall as evaluation metrics for our models. We run our model on various datasets: CICIDS2018, CICIDS2017, UNSW-NB15, NSL-KDD, KDD99 to verify that our model not only identifies particular attacks but performs well on all types of attacks in various datasets. We also draw attention towards a lack of datasets representing the current modern world."
    }
  ]
};
