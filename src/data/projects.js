
import placementTrackerImage from '../assets/images/projects/placement-tracker.webp'
import edusafe360Image from '../assets/images/projects/edusafe-360.webp'

const projects = [
  {
    title: 'Placement Tracker',
    image: placementTrackerImage,
    description:
      'A MERN-stack placement management system that helps students track their placement applications in one place, with secure authentication, resume management, notifications, and AI-powered resume analysis.',
    techStack: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT',
      'REST APIs',
      'Google Gemini API',
      'Git',
    ],
    highlights: [
      'Validated application workflows using 30+ student profiles and 20+ company records',
      'Implemented JWT authentication and Role-Based Access Control (RBAC)',
      'Secured 20+ REST API routes with separate student and admin permissions',
      'Integrated Google Gemini API for AI-powered resume analysis and job-description matching',
      'Added resume uploads and in-app notifications',
    ],
    github: 'https://github.com/skjha1808/Placement-Tracker',
    live: 'https://placement-tracker-skjha-dev.vercel.app/',
  },
  {
    title: 'EduSafe-360',
    image: edusafe360Image,
    description:
      'A smart student safety management system featuring role-based authentication, real-time location tracking, geofencing alerts, emergency routing, and location-based risk awareness.',
    techStack: [
      'Node.js',
      'Express.js',
      'MongoDB',
      'Firebase Firestore',
      'EJS',
      'OpenWeatherMap API',
      'OpenStreetMap API',
      'Nodemailer',
      'Git',
    ],
    highlights: [
      'Implemented role-based authentication for student and teacher accounts',
      'Developed real-time location tracking using Firebase Firestore',
      'Integrated geofencing alerts and emergency routing',
      'Built a rule-based safety chatbot with live weather and location-risk lookup',
      'Implemented automated email alerts using Nodemailer',
    ],
    github: 'https://github.com/skjha1808/EduSafe-360',
    live: 'https://edusafe-360.onrender.com/',
  },
]

export default projects
