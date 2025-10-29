import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  carrent,
  jobit,
  tripguide,
  threejs,
  iot,
  nsic,
  java,
  github,
  arduino,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Frontend Developer",
    icon: web,
  },
  {
    title: "React Developer",
    icon: reactjs,
  },
  {
    title: "IoT Systems Developer",
    icon: iot,
  },
  {
    title: "Content Creator",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Java",
    icon: java,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Arduino IDE",
    icon: arduino,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "github",
    icon: github,
  },
  {
    name: "figma",
    icon: figma,
  },
];

const experiences = [
  {
    title: "Embed IoT intern",
    company_name: "NSIC",
    icon: nsic,
    iconBg: "#E6DEDD",
    date: "Jan 2023 - Present",
    points: [
      "Developing and maintaining web applications using React.js and other related technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
];


const projects = [
  {
    name: "Quiz Application",
    description:
      " Created a Quiz Application based on MERN stack. Designed quiz questions with images and videos for more interactivity and user engagement. Included functionalities for admins to export results of quizzes in Excel format for performance tracking and reporting. ",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
    ],
    image: carrent,
    source_code_link: "https://github.com/",
  },
  {
    name: "Automatic gas monitoring and controll system",
    description:
      "Architected an Arduino-based gas leakage detection and control system using MQ-series gas sensors and solenoid valves to automatically shut off gas supply and cut household power in case of leakage. ",
    tags: [
      {
        name: "Arduino IDE",
        color: "blue-text-gradient",
      },
      {
        name: "blynk app",
        color: "green-text-gradient",
      },
      {
        name: "esp-32",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    source_code_link: "https://github.com/",
  },
  {
    name: "ESP32-Based Quiz Buzzer System",
    description:
      " Developed an ESP32-based quiz buzzer system with real-time lockout and multi-team support. Implemented Python socket programming for cross-PC data transfer and synchronized quiz control. Integrated audio-visual feedback and projector display for enhanced interactivity.",
    tags: [
      {
        name: "Arduino IDE",
        color: "blue-text-gradient",
      },
      {
        name: "python",
        color: "green-text-gradient",
      },
      {
        name: "esp-32",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    source_code_link: "https://github.com/",
  },
];

export { services, technologies, experiences, projects };