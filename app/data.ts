export const portfolioData = {
  personalInfo: {
    name: "Victor Ogundele",
    title: "AI Researcher & Engineer",
    tagline: "Robotics • Computer Vision • Edge AI",
    location: "Kwara, Nigeria",
    email: "vogundele7@gmail.com",
    phone: "+2349028324151",
    github: "https://github.com/javo3000",
    linkedin: "https://www.linkedin.com/in/victor-ogundele/",
    nsbeId: "498620",
    profileImage: "/profile.png",
    profileImageTech: "/profile-tech.jpg",
    introduction: `I am an AI Researcher and Electrical Engineer passionate about Robotics, Computer Vision, and deploying Artificial Intelligence at the edge. I specialize in building intelligent autonomous systems that solve real-world problems, particularly in healthcare and agriculture for developing nations.

My work spans from designing custom embedded systems to deploying AI models for OCR, plant disease detection, and autonomous vehicle safety. I believe in creating technology that is not just innovative but accessible and impactful.`,
    // Add your own items here. Ensure files are in the 'public' folder.
    // For videos, use type: "video" and src: "/my-video.mp4"
    carouselMedia: [
      { type: "image", src: "/f1-car.jpg", alt: "Indigenous F1 Car Build" },
      { type: "video", src: "/demo1.mp4", title: "HAVVA IoT" },
      { type: "video", src: "/demo2.mp4", title: "PCB Board Sizing" },
      { type: "video", src: "/demo3.mp4", title: "Fuel Monitoring System" },
      { type: "video", src: "/demo4.mp4", title: "F1-Car Build" },
      { type: "video", src: "/demo5.mp4", title: "MedVi- Digitising Healthcare Records" },
      { type: "image", src: "/project-media-1.jpg", alt: "Intruder Alert" },
      { type: "image", src: "/project-media-2.png", alt: "Raspberry Compute Module" },
      { type: "image", src: "/project-media-3.jpg", alt: "Havva IoT" },
      { type: "image", src: "/project-media-4.jpg", alt: "Fuel Monitoring System" },
      { type: "video", src: "https://www.loom.com/embed/6ad1835d8e3742fb9225f1152bfaa257", title: "N8N Workflow Integration" },
    ],
  },

  education: {
    degree: "Bachelor of Engineering (B.Eng.)",
    field: "Electrical and Electronics Engineering",
    institution: "University of Ilorin",
    location: "Ilorin, Nigeria",
    duration: "Sept 2019 – Oct 2025",
    honors: "First Class Honors",
    cgpa: "4.67/5.00",
    ranking: "Top 2%",
    coursework: [
      "Control Engineering",
      "Digital Control Engineering",
      "Measurement & Instrumentation",
      "Electric Circuit Theory",
      "Electronic Circuits",
      "Digital Electronics",
      "Microprocessor Hardware & Software",
      "Assembly Language Programming",
      "Digital System Design & VHDL",
      "Data Communications & Networking",
      "Principles of Communication Engineering",
      "Power Electronics",
    ],
    thesis: {
      title: "Design and Development of an Electronic Health Record System",
      description: "Designed Custom Embedded Systems and deployed artificial intelligence on the edge to process healthcare record images and achieve ~85–90% OCR accuracy, enabling structured and secure Electronic Healthcare Records in low-resource settings.",
      links: {
        video: "#",
        github: "#",
        paper: "#",
      },
    },
  },

  researchInterests: [
    "Robotics",
    "Computer Vision",
    "Artificial Intelligence",
    "Edge AI & Embedded Systems",
    "Healthcare Technology",
    "Agricultural AI",
  ],

  skills: {
    languagesAndTools: [
      "Python",
      "FastAPI",
    ],
    aiEcosystem: [
      "LangChain, LangGraph, MCP",
      "OpenAI, Gemini APIs",
      "JAX, NumPy, TensorFlow",
      "Embeddings & Vector DBs",
      "Prompt Engineering",
      "Computer Vision (OpenCV)",
    ],
    backendAndCloud: [
      "MongoDB, PostgreSQL",
      "AWS / GCP Foundations",
      "Docker",
      "pydantic-settings",
    ],
    embedded: [
      "ESP32, Arduino",
      "Custom PCB Design",
      "Sensor Integration",
      "Edge AI Deployment",
    ],
  },

  publications: [
    {
      title: "Paper to AI: Leveraging Low-cost Edge AI Solutions to Digitize Handwritten Medical Records",
      venue: "Under Review, AAAI 2025",
      year: "2025",
      link: "#",
    },
    {
      title: "Enabling data-driven AI solutions for robust healthcare services in sub-Saharan Africa",
      venue: "Research Paper",
      year: "2024",
      link: "#",
    },
    {
      title: "Leveraging Robotics in Healthcare for Developing Nations: A Review",
      venue: "Research Paper",
      year: "2024",
      link: "#",
    },
  ],

  experience: [
    {
      role: "Research Assistant & Intern",
      company: "McGeorge Consulting Ltd.",
      duration: "Jan 2024 – Present",
      highlights: [
        "Reviewed 15+ research papers on AI applications in additive manufacturing",
        "Curated datasets to train decision tree AI models for SLS powder reuse builds",
        "Developed CropGuard: computer vision–based early detection system for plant diseases",
        "Led AI model development for RipenessAI (fruit classification) and SoilSense (soil fertility detection)",
        "Designed vital sign monitoring system with ESP32, achieving 95% accuracy",
      ],
    },
    {
      role: "Engineering Intern",
      company: "XtreMechanics Academy",
      duration: "Apr 2024 – Oct 2024",
      highlights: [
        "Optimized axle design in locally built Formula One prototype",
        "Built Arduino-based fuel level indicator with 90% reliability",
        "Led development of obstacle-avoiding robotic car",
      ],
    },
    {
      role: "Electronics Intern",
      company: "Mustech Electronics Lab",
      duration: "Feb 2022 – Jan 2024",
      highlights: [
        "Designed custom PCBs for intruder alert systems, reducing costs by 30%",
        "Mentored junior interns on embedded systems, increasing competency by 40%",
      ],
    },
  ],

  projects: [
    {
      title: "Drone Swarm Control System",
      description: "JAX-based multi-agent drone swarm control system with real-time coordination and safety constraints.",
      image: "/profile-tech.jpg",
      tags: ["JAX", "Multi-Agent", "Robotics", "Control Systems"],
      github: "https://github.com/javo3000/drone_swarms",
      featured: true,
    },
    {
      title: "Human-Centered Safety Filter",
      description: "AI-assisted safety filter for autonomous motorsport applications, implementing human-centered control with neural network-based predictions.",
      image: null,
      tags: ["Python", "NumPy", "Safety AI", "Control"],
      github: "https://github.com/javo3000/Human-Centered-Safety-Filter",
      featured: true,
    },
    {
      title: "Indigenous F1 Car Build (Version 2)",
      description: "Contributed to the design and optimization of a locally-built Formula One prototype at XtreMechanics Academy, focusing on axle optimization and performance improvements.",
      image: "/f1-car.jpg",
      tags: ["Mechanical Design", "F1", "Engineering"],
      featured: true,
    },
    {
      title: "Electronic Health Record System",
      description: "Edge AI-powered system for digitizing handwritten medical records with ~85-90% OCR accuracy, designed for low-resource healthcare settings.",
      image: null,
      tags: ["Edge AI", "OCR", "Healthcare", "ESP32"],
      github: "#",
      paper: "#",
      featured: true,
    },
    {
      title: "CropGuard",
      description: "Computer vision–based early detection system for plant disease management in Nigerian agriculture, leveraging AI to improve crop yields.",
      image: null,
      tags: ["Computer Vision", "Agriculture", "AI"],
      github: "#",
      featured: true,
    },
    {
      title: "Vital Sign Monitoring System",
      description: "ESP32-based vital sign monitoring with 95% accuracy in pulse and temperature tracking for healthcare applications.",
      image: null,
      tags: ["ESP32", "Healthcare", "Embedded"],
      github: "#",
    },
    {
      title: "Intelligent Customer Service Agent",
      description: "Multilingual AI support agent using LangChain, connecting to Odoo ERP for order inquiries and compliance advisory.",
      image: null,
      tags: ["LangChain", "FastAPI", "AI Agent"],
      github: "#",
    },
  ],

  awards: [
    {
      title: "NSBE CSP/CGP/Fellows Scholarship",
      issuer: "National Society of Black Engineers",
      year: "2025",
      amount: "$2,500",
      description: "Awarded for consistent excellent academic performance and dedication to NSBE's mission.",
      link: "#",
    },
    {
      title: "NNPC/SPDC Scholarship",
      issuer: "Nigerian National Petroleum Corporation / Shell",
      year: "2021 – 2025",
      amount: "$600",
      description: "Retained for 4 consecutive years for outstanding academic achievements.",
    },
    {
      title: "NNPC/TOTAL Scholarship",
      issuer: "Nigerian National Petroleum Corporation / TotalEnergies",
      year: "2020 – 2025",
      amount: "$600",
      description: "Retained for 5 consecutive years for outstanding academic achievements.",
      link: "#",
    },
  ],

  volunteering: [
    {
      role: "Chapter Programs Chair",
      organization: "NSBE, University of Ilorin Chapter",
      duration: "Oct 2024 – Oct 2025",
      highlights: [
        "Organized first NSBE-Nigeria National Conference",
        "Hosted Academic Excellence Symposium with 100+ attendees",
        "Introduced NSBE Muffler Concept & Exit Lounge for graduating members",
      ],
    },
    {
      role: "Villax Agentic AI Training",
      organization: "Villax",
      duration: "Sept 2025",
      highlights: [
        "Designed and delivered training on Agentic AI systems",
        "Led workshops on prompt engineering, LangChain, and OpenAI frameworks",
        "Mentored participants on ethical AI deployment",
      ],
    },
    {
      role: "Community Service (COBES)",
      organization: "University of Ilorin",
      duration: "Oct 2024",
      highlights: [
        "Constructed a makeshift bridge improving community access",
        "Donated supplies to Amoyo Primary Healthcare Centre",
        "Delivered mentorship talks to pre-collegiate students",
      ],
    },
  ],

  memberships: [
    "National Society of Black Engineers (NSBE) - ID: 498620",
    "Nigerian Society of Engineers (NSE) - Graduate Member",
  ],

  certifications: [
    {
      title: "Complete Prompt Engineering for AI Bootcamp",
      status: "In Progress",
      year: "2025",
    },
    {
      title: "Google's Introduction to Generative AI",
      year: "2024",
      link: "#",
    },
    {
      title: "SuperTeamNG 30 Days LLM Bootcamp",
      year: "2024",
    },
  ],

  lookingFor: {
    description: "I want to work with teams pushing the boundaries of AI in robotics, computer vision, and autonomous systems. I'm especially excited about edge AI deployment, healthcare technology, and building systems that create real impact in developing nations.",
    idealRole: [
      "Build AI systems for robotics and autonomous vehicles",
      "Deploy computer vision solutions at the edge",
      "Design intelligent systems for healthcare and agriculture",
      "Contribute to open-source AI research",
    ],
  },
};
