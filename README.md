# Shubham Kumar — Developer Portfolio

A personal developer portfolio built with React, Vite, and Tailwind CSS to showcase my technical skills, projects, and development experience.

## 🌐 Live Portfolio

[Visit Portfolio](https://shubham-portfolio-skjha-dev.vercel.app/)

## 🛠️ Tech Stack

- React.js
- Vite
- JavaScript
- Tailwind CSS

## ✨ Features

- Responsive design for different screen sizes
- About section
- Technical skills showcase
- Featured projects with key highlights
- GitHub repositories and live project links
- Resume download
- Contact section
- Smooth section navigation
- Reusable UI components
- Optimized WebP images for improved loading performance

## 🚀 Featured Projects

### Placement Tracker

A MERN-stack placement management platform that helps students manage placement applications, explore company opportunities, upload resumes, and receive in-app notifications. It also integrates Google Gemini API for AI-powered resume analysis and job-description matching.

- [Live Demo](https://placement-tracker-skjha-dev.vercel.app/)
- [GitHub Repository](https://github.com/skjha1808/Placement-Tracker)

### EduSafe-360

A student safety management platform featuring role-based authentication, real-time location tracking, geofencing alerts, emergency routing, and a rule-based safety chatbot with live weather and location-risk lookup.

- [Live Demo](https://edusafe-360.onrender.com/)
- [GitHub Repository](https://github.com/skjha1808/EduSafe-360)

## ⚙️ Getting Started

### Clone the repository

```bash
git clone https://github.com/skjha1808/Shubham-Portfolio.git
```

### Navigate to the project directory

```bash
cd Shubham-Portfolio
```

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

## 🏗️ Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run lint` | Check code for linting issues |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run optimize:images` | Generate optimized WebP images from original images |

## 🖼️ Image Optimization

The project uses optimized WebP images to reduce image file sizes and improve loading performance.

Original images are preserved separately, while optimized images are stored in the appropriate asset directories.

To regenerate optimized images after updating the originals, run:

```bash
npm run optimize:images
```

## 📁 Project Structure

```text
Shubham-Portfolio/
├── public/
│   ├── images/
│   │   └── profile/
│   │       └── profile.webp
│   ├── favicon.svg
│   ├── icons.svg
│   └── resume.pdf
│
├── scripts/
│   └── optimize-images.js
│
├── src/
│   ├── assets/
│   │   └── images/
│   │       ├── originals/
│   │       │   ├── profile/
│   │       │   └── projects/
│   │       └── projects/
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Footer.jsx
│   │   │   └── Navbar.jsx
│   │   └── ui/
│   │       ├── OptimizedImage.jsx
│   │       └── ProjectCard.jsx
│   │
│   ├── data/
│   ├── sections/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## 📫 Connect

- [GitHub](https://github.com/skjha1808)
- [LinkedIn](https://www.linkedin.com/in/skjha1808/)
- [LeetCode](https://leetcode.com/u/skjha1808/)

---

💻 **Built with React, Vite, and Tailwind CSS by Shubham Kumar.**