export const personalInfo = {
  name: "Qays Alsary",
  title: "Software Engineer & Flutter Developer",
  tagline: "Building beautiful, scalable mobile applications with 2+ years of experience",
  email: "qays1337@gmail.com",
  phone: "+963 940715870",
  whatsapp: "+963 940715870",
  location: "Damascus, Syria",
  linkedin: "https://linkedin.com/in/qaysalsary",
  github: "https://github.com/qaysalsary",
  cvUrl: "/assets/Qays_Alsary_CV.pdf",
  bio: "Software Engineer with over two years of hands-on experience in Flutter. I excel in Agile methodologies and all phases of the Software Development Life Cycle (SDLC). My strong foundation in engineering principles and emerging technologies allows me to create intuitive and user-friendly mobile applications. Possessing proven leadership and management skills, I effectively guide project teams to deliver high-quality solutions.",
};

export const skills = {
  languages: ["Dart", "Java", "C++", "Python", "JavaScript"],
  frameworks: ["Flutter", "Laravel", "React"],
  backend: ["Firebase", "MySQL", "SQLite", "Hive"],
  tools: ["Git", "Jira", "Figma", "Linux", "Swagger"],
  professional: ["Agile/Scrum", "Clean Architecture", "Team Leadership", "Requirements Gathering", "Stakeholder Communication"]
};

export const experience = [
  {
    id: 1,
    company: "Reparametrize Studio",
    role: "Volunteer Flutter Team Leader",
    period: "March 2025 - Present",
    location: "Remote",
    responsibilities: [
      "Led architecture design and development of scalable Flutter applications",
      "Introduced testing protocols, Agile/Scrum practices, and performance optimizations",
      "Managed and mentored a cross-functional Flutter team",
      "Aligned technical execution with product goals"
    ]
  },
  {
    id: 2,
    company: "Shella",
    role: "Flutter Developer",
    period: "July 2024 - May 2025",
    location: "Saudi Arabia (Remote)",
    responsibilities: [
      "Developed cross-platform food delivery application using Flutter",
      "Built both mobile and web versions for broader accessibility",
      "Integrated payment gateways, location services, and push notifications",
      "Maintained high code quality through rigorous testing and code reviews"
    ]
  },
  {
    id: 3,
    company: "Juzour Organization",
    role: "Lead Flutter Developer",
    period: "April 2023 - June 2024",
    location: "Damascus, Syria",
    responsibilities: [
      "Led a team of two Flutter developers",
      "Authored Software Requirements Specification (SRS) document",
      "Developed key features including user authentication and service management",
      "Applied agile methodologies to enhance workflow efficiency"
    ]
  },
  {
    id: 4,
    company: "Freelancer",
    role: "Flutter Developer",
    period: "February 2022 - Present",
    location: "Remote",
    responsibilities: [
      "Designed and developed robust cross-platform mobile applications",
      "Collaborated with clients to gather requirements and deliver solutions",
      "Integrated various third-party APIs",
      "Applied agile development practices"
    ]
  }
];

export const projects = [
  {
    id: "shella-food-delivery",
    title: "Shella Food Delivery",
    category: "Mobile & Web App",
    year: "2024-2025",
    shortDesc: "Comprehensive food delivery platform with mobile and web versions",
    role: "Flutter Developer",
    company: "Shella - Saudi Arabia",
    timeline: "July 2024 - May 2025",
    technologies: ["Flutter", "Dart", "Firebase", "REST API", "Payment Integration", "Google Maps", "Push Notifications"],
    featured: true,
    thumbnail: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&h=600&fit=crop",
    overview: "Developed a comprehensive cross-platform food delivery application for Shella, creating both mobile and web versions. The project focused on delivering a seamless user experience for food ordering and delivery services across multiple platforms.",
    challenge: "The main challenge was creating a unified experience across mobile and web platforms while ensuring optimal performance, integrating multiple third-party services, and maintaining code quality across a large codebase.",
    solution: "Implemented clean architecture principles with a shared business logic layer, utilized Flutter's cross-platform capabilities effectively, and established rigorous testing and code review processes to ensure high quality delivery.",
    features: [
      "User registration and authentication system",
      "Restaurant browsing with advanced filtering",
      "Interactive menu display with customization options",
      "Real-time order placement and tracking",
      "Multiple payment gateway integration",
      "Location-based restaurant discovery",
      "Push notification system for order updates",
      "Responsive design for all screen sizes"
    ],
    images: [
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1526367790999-0150786686a2?w=1200&h=800&fit=crop"
    ],
    liveUrl: "https://play.google.com/store/apps/details?id=com.food.shala",
    githubUrl: null
  },
  {
    id: "car-x",
    title: "Car X",
    category: "Mobile App",
    year: "2023-2024",
    shortDesc: "Comprehensive automotive assistance application",
    role: "Flutter Developer",
    company: "Freelance Project",
    timeline: "2023 - 2024",
    technologies: ["Flutter", "Dart", "Clean Architecture", "REST API", "Multi-language Support", "Firebase"],
    featured: true,
    thumbnail: "https://customer-assets.emergentagent.com/job_myfolio-plus/artifacts/0il3qm7u_account.png",
    overview: "Collaborated in the development of a robust, cross-platform, user-friendly mobile application for automotive services. The app provides comprehensive car care solutions with personalized user experiences.",
    challenge: "Building a complex application with multiple features while maintaining clean architecture, ensuring smooth performance, and providing an intuitive user experience for diverse user needs.",
    solution: "Implemented Clean Architecture for a scalable and maintainable codebase, created responsive UI designs that adapt seamlessly across devices, and integrated multi-language support for international accessibility.",
    features: [
      "Account personalization and profile management",
      "Advanced filtering for car care services",
      "Multi-language support (Arabic & English)",
      "Service booking and scheduling",
      "Real-time service tracking",
      "Payment integration",
      "Push notifications for service reminders",
      "Car maintenance history tracking"
    ],
    images: [
      "https://customer-assets.emergentagent.com/job_myfolio-plus/artifacts/0il3qm7u_account.png",
      "https://customer-assets.emergentagent.com/job_myfolio-plus/artifacts/500hso6j_create%20account.png",
      "https://customer-assets.emergentagent.com/job_myfolio-plus/artifacts/ct5hw9j5_filtered%20search.png"
    ],
    liveUrl: "https://play.google.com/store/apps/details?id=com.carx.app",
    githubUrl: null
  },
  {
    id: "kinda-kids",
    title: "Kinda Kids",
    category: "Educational App",
    year: "2023",
    shortDesc: "Interactive educational app for children's letter learning",
    role: "Flutter Developer",
    company: "Personal Project",
    timeline: "2023",
    technologies: ["Flutter", "Dart", "Gamification", "Audio/Video Integration", "Local Storage"],
    featured: true,
    thumbnail: "https://customer-assets.emergentagent.com/job_myfolio-plus/artifacts/7kxepiox_brandbird%20%285%29.png",
    overview: "Developed an interactive educational application designed to help children master letter writing in both Arabic and English through engaging gamification and multimedia learning approaches.",
    challenge: "Creating an engaging, educational experience for young children while ensuring the app is intuitive enough for independent use and provides effective learning outcomes.",
    solution: "Utilized gamification elements to maintain engagement, integrated instructional videos and auditory cues for comprehensive learning support, and designed a colorful, child-friendly interface with clear visual feedback.",
    features: [
      "Interactive letter writing practice",
      "Bilingual support (Arabic & English)",
      "Gamification with unlockable content",
      "Instructional video tutorials",
      "Audio pronunciation guides",
      "Progress tracking system",
      "Colorful, child-friendly interface",
      "Reward system for motivation"
    ],
    images: [
      "https://customer-assets.emergentagent.com/job_myfolio-plus/artifacts/7kxepiox_brandbird%20%285%29.png",
      "https://customer-assets.emergentagent.com/job_myfolio-plus/artifacts/2terqkyg_brandbird%20%286%29.png"
    ],
    liveUrl: "https://www.behance.net/gallery/192670625/educational-game-for-children",
    githubUrl: null
  }
];

export const education = {
  degree: "Bachelor's Degree in Information Technology Engineering",
  university: "Damascus University",
  period: "2019 - 2024",
  location: "Damascus, Syria"
};

export const teaching = [
  {
    role: "Teaching Assistant",
    institution: "Faculty of Information Technology Engineering, Damascus University",
    period: "2024 - Present"
  },
  {
    role: "Teaching Assistant",
    institution: "Aljazera Private University",
    period: "2025 - Present"
  }
];