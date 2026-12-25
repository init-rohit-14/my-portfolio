// Portfolio data for Rohit Jaiswal

const projects = [
  // {
  //   title: "E-Commerce Platform",
  //   description: "Full-stack e-commerce web application with user authentication, cart, and payment integration.",
  //   tech: ["React", "Node.js", "Express", "PostgreSQL"],
  //   link: "#",
  //   repo: "#"
  // },
  // {
  //   title: "Task Management API",
  //   description: "RESTful API for task tracking with user authentication, CRUD operations, and role-based access.",
  //   tech: ["Node.js", "TypeScript", "MongoDB"],
  //   link: "#",
  //   repo: "#"
  // },
  // {
  //   title: "Portfolio Website",
  //   description: "Responsive portfolio website built with modern CSS and JavaScript, highlighting projects and skills.",
  //   tech: ["HTML5", "CSS3", "JavaScript"],
  //   link: "#",
  //   repo: "#"
  // },
  // // {
  // //   title: "Real-Time Chat Application",
  // //   description: "WebSocket-based chat application with rooms, direct messages, and typing indicators.",
  // //   tech: ["React", "Socket.io", "Node.js"],
  // //   link: "#",
  // //   repo: "#"
  // // },
  {
    title: "CodeArena - Write. Run. Master.",
    description: "CodeArena is a full-stack online coding platform supporting Python, C, C++ and Java. It features secure code execution, programming challenges, timed contests, leaderboards and user profiles.",
    tech: ["Docker", "Python", "Java", "SQLite"],
    image: "images/CodeArena_logo.png",
    repo: "https://github.com/init-rohit-14/CodeArena"
  }
];

const certificates = [
  {
    title: "Global Initiative: CODE HIKING 2024",
    issuer: "St.Xavier's College Coding Club",
    date: "2024",
    category: "technical",
    link: "#",
    image: "images/certificate_codehiking.jpg"
  },
  {
    title: "Programming Foundations with HTML, CSS and JS",
    issuer: "Duke University, Coursera",
    date: "2025",
    category: "technical",
    link: "",
    image: "images/certificate1.png"
  },
  {
    title: "Algothon 2025",
    issuer: "Dept of Engg Foundation, CU",
    date: "2025",
    category: "technical",
    link: "#",
    image: "images/certificate_ideathon.jpeg"
  },
  {
    title: "Spring and Angular Full Stack Developer",
    issuer: "Infosys, Springboard",
    date: "2026",
    category: "technical",
    link: "#",
    image: "images/certificate_infosys.png"
  },
  {
    title: "Mini Marathon",
    issuer: "University Level | St.Xavier's College",
    date: "2022",
    category: "non-technical",
    link: "#",
    image: "images/certificate_marathon.jpg"
  },
  {
    title: "Cycle Rally",
    issuer: "University Level | St.Xavier's College",
    date: "2023",
    category: "non-technical",
    link: "#",
    image: "images/certificate_cycle.jpg"
  },
  {
    title: "International Cricket Tournament",
    issuer: "International Level | Chandigarh University",
    date: "2026",
    category: "non-technical",
    link: "#",
    image: "images/certificate_cricket.jpeg"
  }
];

const skills = {
  languages: ["C", "C++", "JavaScript", "Python"],
  frontend: ["HTML5", "CSS3", "React", "Next.js"],
  backend: ["Node.js", "Express", "Java"],
  database: ["MySQL", "PostgreSQL", "Supabase"],
  devops: ["Git", "GitHub", "Vercel", "Bootstrap", "Postman"]
};

// Expose data for app.js
window.projectsData = projects;
window.certificatesData = certificates;
window.skillsData = skills;
