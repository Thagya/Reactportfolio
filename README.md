# ReactPortfolio

A personal portfolio website built with **React** to showcase my skills, projects, experience, and contact information. This portfolio highlights my work as a Software Engineering undergraduate and demonstrates modern web development techniques.

## Deploy link

https://thagya.github.io/Reactportfolio/


## Features

- **Home Section:** Introduction with animated text and profile image.
- **About Section:** Personal background, skills, and education.
- **Projects Section:** Showcase of personal and academic projects with descriptions.
- **Experience Section:** Work and internship experiences.
- **Skills Section:** Technical skills with progress visualization.
- **Contact Section:** Contact form and social media links.
- **Download CV:** Direct download of CV from the portfolio.
- **3D Animations & Effects:** Floating elements, gradients, and hover animations.
- Fully responsive design for mobile and desktop screens.

## Technologies Used

- **Frontend:** React, Tailwind CSS, Pure CSS for animations.
- **3D Animations:** `@react-three/fiber`, `@react-three/drei`
- **Icons:** `lucide-react`
- **Deployment:** Vercel / Netlify / GitHub Pages
- **Version Control:** Git, GitHub

## Project Structure
my-app/
├─ public/
│ ├─ images/ # Portfolio images
│ └─ files/ # CV and other downloadable files
├─ src/
│ ├─ components/
│ │ ├─ sections/ # Hero, About, Projects, Skills, Experience, Contact
│ │ ├─ 3d/ # Floating 3D elements
│ │ └─ ui/ # Button, Card, Badge components
│ ├─ App.jsx
│ └─ globals.css # Tailwind + custom styles
├─ package.json
└─ README.md


## Installation

1. Clone the repository:

git clone https://github.com/Thagya/Reactportfolio.git


Navigate to the project folder:

cd Reactportfolio/my-app


Install dependencies:

npm install


Start the development server:

npm run dev
