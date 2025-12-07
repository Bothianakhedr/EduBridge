import { CiMap } from "react-icons/ci";
import { FaCreditCard, FaImages } from "react-icons/fa";

export const cardData = [
  {
    id: 1,
    img: <CiMap/>,
    title: "Books Library",
    description: "The gradual accumulation of information about atomic and small-scale behaviour...",
    color: "#E74040",
    bgColor: "#FFDCDA",
  },
  {
    id: 2,
    img: <FaImages />,
    title: "Market Analysis",
    description: "The gradual accumulation of information about atomic and small-scale behaviour...",
    color: "#2DC071",
    bgColor: "#B9EAA8",
  },
  {
    id: 3,
    img: <FaCreditCard />,
    title: "50+ Online Courses",
    description: "The gradual accumulation of information about atomic and small-scale behaviour...",
    color: "#23A6F0",
    bgColor: "#B2E3FF",
  },
];

export const coursesData = [
  {
    id: 1,
    img: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fG9ubGluZSUyMGNvdXJzZXN8ZW58MHx8MHx8fDA%3D",
    department: "Software Development",
    title: "Full-Stack Development",
    rating: "4.8",
    description:
      "Master full-stack development and learn how to build complete applications using modern technologies with real-world projects.",
    sales: "320",
    price: "$24.99",
    discount: "$14.99",
    duration: "45hr 10min",
    lessons: "210 Lessons",
  },

  {
    id: 2,
    img: "https://images.unsplash.com/photo-1448932223592-d1fc686e76ea?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fG9ubGluZSUyMGNvdXJzZXN8ZW58MHx8MHx8fDA%3D",
    department: "Software Development",
    title: "Project Design",
    rating: "4.6",
    description:
      "Transform ideas into actionable plans with our Project Design course! Learn to structure, organize, and execute projects effectively using professional tools and techniques.",
    sales: "160",
    price: "$15.99",
    discount: "$7.99",
    duration: "30hr 30min",
    lessons: "121 Lessons",
  },

  {
    id: 3,
    img: "https://images.unsplash.com/photo-1485988412941-77a35537dae4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fG9ubGluZSUyMGNvdXJzZXN8ZW58MHx8MHx8fDA%3D",
    department: "Web Development",
    title: "HTML & CSS",
    rating: "4.9",
    description:
      "Build the foundation of web development with our HTML & CSS course—create stunning, responsive websites from scratch with hands-on projects and practical skills.",
    sales: "290",
    price: "$19.99",
    discount: "$9.99",
    duration: "25hr 40min",
    lessons: "98 Lessons",
  },
];

export const ratingData = [
  {
    id: 1,
    stars: "★★★★★",
    img: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D",
    description:
      "This course exceeded my expectations! The content was well-organized, the explanations were clear, and the hands-on projects helped me build real-world skills. Highly recommend it to anyone looking to learn!",
    name: "Gamal Mahmoud",
    job: "Software Engineer",
  },
  {
    id: 2,
    stars: "★★★★☆",
    img: "https://plus.unsplash.com/premium_photo-1690407617542-2f210cf20d7e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGVyc29ufGVufDB8fDB8fHww",
    description:
      "The course was incredibly helpful! The lessons were detailed, the instructor communicated very well, and the exercises made everything easy to understand. Great experience overall!",
    name: "Sara Ibrahim",
    job: "Frontend Developer",
  },
  {
    id: 3,
    stars: "★★★★★",
    img: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGVyc29ufGVufDB8fDB8fHww",
    description:
      "Amazing course! I enjoyed every part of it. The examples were practical, and the guidance was fantastic. This course helped me improve my skills significantly. Definitely worth it!",
    name: "Omar Hassan",
    job: "UI/UX Designer",
  },
];
