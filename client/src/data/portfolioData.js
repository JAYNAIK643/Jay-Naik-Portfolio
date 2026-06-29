import myImage from '../assets/myimage.jpeg';
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram, FaLaptopCode, FaRocket, FaBolt, FaCode, FaUsers, FaGraduationCap, FaBriefcase, FaCertificate, FaDatabase, FaBrain, FaProjectDiagram, FaKey, FaCogs, FaServer, FaGit } from 'react-icons/fa';
import { SiReact, SiNodedotjs, SiMongodb, SiExpress, SiJavascript, SiHtml5, SiTailwindcss, SiGit, SiGithub, SiPostman, SiFigma, SiPython, SiGsap, SiDocker, SiKubernetes, SiNpm, SiGithubactions, SiGooglechrome } from 'react-icons/si';
import { IoLogoCss3 } from 'react-icons/io';
import { BiLogoVisualStudio, BiCompass } from 'react-icons/bi';
import { FiMail, FiMapPin, FiPhone, FiBookOpen } from 'react-icons/fi';
import { FaJava } from 'react-icons/fa';

export const siteData = {
  brandName: 'JN',
  brandDescription: 'MERN Stack Developer passionate about building modern web applications and creating impactful digital experiences.',
};

export const navLinks = [
  { name: 'Home', to: 'hero' },
  { name: 'About', to: 'about' },
  { name: 'Skills', to: 'skills' },
  { name: 'Projects', to: 'projects' },
  { name: 'Experience', to: 'experience' },
  { name: 'Contact', to: 'contact' },
];

export const socialLinks = [
  { icon: FaGithub, href: 'https://github.com/jaynaik', label: 'GitHub' },
  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/jaynaikdeveloper/', label: 'LinkedIn' },
  { icon: FaTwitter, href: 'https://twitter.com/jaynaik', label: 'Twitter' },
  { icon: FaInstagram, href: 'https://instagram.com/jaynaik', label: 'Instagram' },
];

export const heroData = {
  welcomeText: 'Welcome to my Portfolio',
  name: 'Jay Naik',
  rolePhrases: ['MERN Stack Developer', 'Problem Solver', 'Tech Enthusiast', 'Creative Coder'],
  description:
    'BE IT Final Year Student passionate about building modern web applications. Specializing in MongoDB, Express, React, and Node.js to create seamless digital experiences.',
  resumeLink: '/resume/Jay_Naik_Resume.pdf',
  image: myImage,
};

export const aboutData = {
  sectionLabel: 'Get To Know',
  sectionTitle: 'About Me',
  summary:
    'Full Stack Web Developer seeking an opportunity to utilize technical, communication, and problem-solving skills to contribute to organizational growth while continuously learning and improving in a professional environment.',
  objective:
    'I build modern web applications using the MERN stack, with a focus on responsive interfaces, RESTful APIs, and scalable backend solutions powered by React.js, Node.js, Express.js, and MongoDB.',
  intro: [
    'MERN Stack Developer with hands-on experience in React.js, Node.js, Express.js, MongoDB, and Git workflows.',
    'Delivered a Smart City grievance redressal system featuring responsive UI, secure authentication, and intelligent complaint categorization.',
  ],
  technicalFocus:
    'Web development with a strong emphasis on MERN stack solutions, REST APIs, authentication, and collaborative project delivery.',
  strengths: ['Problem Solving', 'Communication Skills', 'Team Collaboration', 'Adaptability'],
  softSkills: ['Communication', 'Problem Solving', 'Team Collaboration', 'Adaptability'],
  professionalInterests: ['Full-stack development', 'Web application engineering', 'API integration', 'Cloud-enabled workflows'],
  coreExpertise: [
    'MERN Stack',
    'React.js',
    'Node.js',
    'Express.js',
    'MongoDB',
    'REST APIs',
    'JWT',
    'Middleware',
    'Git & GitHub',
  ],
  personalHighlights: ['NEU AI Labs Virtual Internship', 'Smart City Grievance Redressal System', 'Chess achievements at college and district level'],
  currentCareerGoal:
    'Seeking a full-stack web developer role to build impactful applications and continue learning modern technologies.',
  stats: [
    { icon: FaLaptopCode, value: 'Smart City', label: 'Major Project' },
    { icon: FaBriefcase, value: 'NEU AI Labs', label: 'Virtual Internship' },
    { icon: FaCertificate, value: '2', label: 'Certifications' },
    { icon: FaGit, value: 'Git & GitHub', label: 'Version Control' },
  ],
  image: myImage,
};

export const skillsData = {
  sectionLabel: 'What I Know',
  sectionTitle: 'My Skills',
  description:
    "I've worked with a range of technologies in web development, from frontend to backend. Here's an overview of my technical skills.",
  categories: [
    {
      title: 'Programming Languages',
      skills: [
        { name: 'Java', icon: FaJava, level: 86, color: '#007396' },
        { name: 'JavaScript', icon: SiJavascript, level: 92, color: '#F7DF1E' },
      ],
    },
    {
      title: 'Frontend Development',
      skills: [
        { name: 'React.js', icon: SiReact, level: 90, color: '#61DAFB' },
        { name: 'HTML5', icon: SiHtml5, level: 93, color: '#E34F26' },
        { name: 'CSS3', icon: IoLogoCss3, level: 92, color: '#1572B6' },
        { name: 'Tailwind CSS', icon: SiTailwindcss, level: 88, color: '#06B6D4' },
        { name: 'GSAP', icon: SiGsap, level: 78, color: '#88CE02' },
      ],
    },
    {
      title: 'Backend Development',
      skills: [
        { name: 'Node.js', icon: SiNodedotjs, level: 88, color: '#339933' },
        { name: 'Express.js', icon: SiExpress, level: 85, color: '#000000' },
        { name: 'SQL', icon: FaDatabase, level: 80, color: '#336791' },
        { name: 'Mongoose', icon: SiMongodb, level: 80, color: '#47A248' },
        { name: 'RESTful APIs', icon: FaServer, level: 84, color: '#2563EB' },
        { name: 'JWT', icon: FaKey, level: 78, color: '#F59E0B' },
        { name: 'Middleware', icon: FaCogs, level: 76, color: '#9333EA' },
      ],
    },
    {
      title: 'Database',
      skills: [
        { name: 'MongoDB', icon: SiMongodb, level: 86, color: '#47A248' },
        { name: 'MongoDB Compass', icon: BiCompass, level: 78, color: '#47A248' },
      ],
    },
    {
      title: 'Tools & Platforms',
      skills: [
        { name: 'VS Code', icon: BiLogoVisualStudio, level: 94, color: '#007ACC' },
        { name: 'NPM', icon: SiNpm, level: 88, color: '#CB3837' },
        { name: 'Chrome Dev Tools', icon: SiGooglechrome, level: 88, color: '#4285F4' },
        { name: 'Docker', icon: SiDocker, level: 76, color: '#2496ED' },
        { name: 'Kubernetes', icon: SiKubernetes, level: 72, color: '#326CE5' },
      ],
    },
    {
      title: 'Version Control',
      skills: [
        { name: 'Git', icon: SiGit, level: 90, color: '#F05032' },
        { name: 'GitHub', icon: SiGithub, level: 91, color: '#181717' },
      ],
    },
    {
      title: 'AI & Productivity Tools',
      skills: [
        { name: 'GitHub Actions', icon: SiGithubactions, level: 78, color: '#222222' },
      ],
    },
    {
      title: 'Core Computer Science Concepts',
      skills: [
        { name: 'Object-Oriented Programming (OOP)', icon: FaProjectDiagram, level: 80, color: '#22C55E' },
        { name: 'Data Structures & Algorithms', icon: FaBrain, level: 82, color: '#8B5CF6' },
        { name: 'Arrays', icon: FaCode, level: 76, color: '#0EA5E9' },
        { name: 'Strings', icon: FaCode, level: 76, color: '#0EA5E9' },
        { name: 'Linked List', icon: FaCode, level: 76, color: '#0EA5E9' },
        { name: 'Stack', icon: FaCode, level: 76, color: '#0EA5E9' },
        { name: 'Queue', icon: FaCode, level: 76, color: '#0EA5E9' },
      ],
    },
  ],
  mernStack: [
    { icon: SiMongodb, name: 'MongoDB', color: '#47A248' },
    { icon: SiExpress, name: 'Express.js', color: '#000000' },
    { icon: SiReact, name: 'React.js', color: '#61DAFB' },
    { icon: SiNodedotjs, name: 'Node.js', color: '#339933' },
  ],
};

export const projectsData = [
  {
    title: 'Grievance Redressal System',
    category: 'Smart City Complaint Platform',
    description:
      'A voice-enabled smart city grievance system that allows citizens to submit, track, and manage complaints online with AI-powered support and secure authentication.',
    keyFeatures: [
      'Voice-based complaint submission using Web Speech API',
      'AI-driven complaint categorization and sentiment analysis',
      'Admin dashboards for Ward Admin and City Admin users',
      'Analytics dashboard for complaint status and performance insights',
      'Secure JWT authentication with Two-Factor Authentication (2FA)',
    ],
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Web Speech API', 'Tailwind CSS', 'JavaScript'],
    role: 'Full Stack Developer',
    status: 'Completed',
    github: 'https://github.com/jaynaik/grievance-system',
    live: null,
    featured: true,
    color: 'from-primary to-secondary',
  },
];

export const experienceData = {
  education: [
    {
      title: 'B.E. - Information Technology',
      institution: 'SPPU',
      location: 'Not specified in resume',
      period: 'Not specified in resume',
      description:
        'Bachelor of Engineering in Information Technology with strong focus on software development, web technologies, and problem solving.',
      achievements: ['SGPA: 8.40', 'Completed coursework aligned with software engineering and web development'],
      majorProject: 'Smart City Grievance Redressal System',
      activities: ['Two-time college-level and one-time district-level chess champion'],
      icon: FaGraduationCap,
      color: 'from-primary to-secondary',
    },
    {
      title: 'HSC',
      institution: '12th',
      location: 'Not specified in resume',
      period: 'Not specified in resume',
      description: 'Higher Secondary Certificate with strong academic performance in the science stream.',
      achievements: ['86.50%'],
      icon: FiBookOpen,
      color: 'from-secondary to-accent',
    },
    {
      title: 'SSC',
      institution: '10th',
      location: 'Not specified in resume',
      period: 'Not specified in resume',
      description: 'Secondary School Certificate with consistently strong academic performance.',
      achievements: ['84.60%'],
      icon: FiBookOpen,
      color: 'from-accent to-primary',
    },
  ],
  experience: [
    {
      title: 'Web Development Intern',
      company: 'NEU AI Labs',
      employmentType: 'Virtual Internship',
      location: 'Remote / Virtual',
      period: '01/2025 – 02/2025',
      description:
        'Gained practical experience in building user interfaces, managing databases, and integrating APIs while contributing to real-world software projects.',
      responsibilities: [
        'Built practical experience in full-stack development and real-world software workflows',
        'Strengthened skills in UI development, database handling, and API integration',
        'Learned version control using Git and collaborated through GitHub',
        'Built a mini full-stack project as part of the internship tasks',
      ],
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Git', 'GitHub', 'REST APIs'],
      achievements: [
        'Completed internship exposure in full-stack web development',
        'Improved understanding of collaborative software development practices',
      ],
      impact: [
        'Bridged academic learning with hands-on development experience',
        'Improved readiness for professional software engineering roles',
      ],
      icon: FaBriefcase,
      color: 'from-accent to-primary',
    },
  ],
  certifications: [
    {
      title: 'Data Structures & Algorithms with Java',
      issuer: 'NEU AI Labs',
      date: 'Not specified in resume',
      icon: FaCertificate,
    },
    {
      title: 'Full Stack Web Development',
      issuer: 'NEU AI Labs',
      date: 'Not specified in resume',
      icon: FaCertificate,
    },
  ],
};

export const contactData = {
  sectionLabel: 'Get In Touch',
  sectionTitle: 'Contact Me',
  description:
    "Have a project in mind or want to collaborate? Feel free to reach out. I'm always open to discussing new opportunities.",
  contactInfo: [
    {
      icon: FiMail,
      title: 'Email',
      value: 'JAYNAIK419@gmail.com',
      href: 'mailto:JAYNAIK419@gmail.com',
    },
    {
      icon: FiMapPin,
      title: 'Location',
      value: 'Pune, India',
      href: null,
    },
    {
      icon: FiPhone,
      title: 'Phone',
      value: '+91 9307707643',
      href: 'tel:+919307707643',
    },
  ],
  calloutTitle: "Let's Build Something Amazing",
  calloutDescription:
    "I'm currently available for freelance work and full-time positions. If you have a project that needs some creative touch, I'd love to hear about it.",
};
