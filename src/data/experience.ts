// Experience item interface
interface ExperienceItem {
  date: string;
  title: string;
  organization: string;
  description: string;
}

// Education item interface
interface EducationItem {
  date: string;
  degree: string;
  institution: string;
  description: string;
}

// Work experience data - Update with your professional experience
export const experienceData: ExperienceItem[] = [
  {
  date: "Jul 2025 - Dec 2025", // Update date range
  title: "SDE Intern", // Update job title
  organization: "KalkiFI AI Solutions", // Update company name
  description: "Pioneered a violence and intrusion detection system using computer vision transformers on AWS SageMaker, reducing reliance on security personnel by 60%. Developed a YOLOv8-based attendance system on Google Cloud with Docker and MySQL, cutting wait times by 45%." // Update job description
},
{
  date: "Apr 2025 - Sep 2025", // Update date range
  title: "AI/ML Intern", // Update job title
  organization: "Tranquil AI", // Update company name
  description: "Engineered end-to-end machine learning models for mood analysis and adaptive therapy, achieving a 15% improvement in prediction accuracy. Successfully integrated these personalized features into a live production pipeline, reducing processing latency by 20%." // Update job description
}

  // Add more work experience entries here
];

// Education data - Update with your educational background
export const educationData: EducationItem[] = [
  {
    date: "2022 - 2026", // Update education dates
    degree: "Bachelor of Technology in Computer Science Engineering with specialization in IoT", // Update degree
    institution: "Vellore Institute of Technology, Vellore", // Update institution
    description: "CGPA: 7.49/10. Specialized in Web Development, Data Structures & Algorithms, and Software Engineering. Actively involved in coding clubs and technical events." // Update education details
  },
  {
    date: "2021 - 2022", // Update education dates
    degree: "Class XII", // Update degree
    institution: "KV No.1 AFS Adampur, Jalandhar, Punjab", // Update institution
    description: "Percentage: 74.6" // Update education details
  },
  {
    date: "2019 - 2020", // Update education dates
    degree: "Class X", // Update degree
    institution: "KV No.1 AFS Adampur, Jalandhar, Punjab", // Update institution
    description: "Percentage: 81.6" // Update education details
  },
  // Add more education entries here
];