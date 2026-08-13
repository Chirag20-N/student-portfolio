import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Projects from './pages/Projects';
import TaskManager from './pages/TaskManager';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import './App.css';

export default function App() {
  const [themeMode, setThemeMode] = useState('dark');
  const [headerThemeColor, setHeaderThemeColor] = useState('#6366f1');

  useEffect(() => {
    document.documentElement.classList.remove('light-theme', 'dark-theme');
    document.documentElement.classList.add(`${themeMode}-theme`);
  }, [themeMode]);

  const toggleThemeMode = () => {
    setThemeMode((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const studentInfo = {
    studentName: 'Chirag Nakum',
    siteTitle: 'React & Frontend Web Developer',
    tagline: 'Building high-performance, modular React web applications with clean component architecture.'
  };

  const skillsData = [
    { id: 1, name: 'React.js & Router', category: 'Frontend', proficiency: 94, icon: '⚛️', description: 'Multi-page client routing, state management, custom hooks' },
    { id: 2, name: 'JavaScript (ES6+)', category: 'Languages', proficiency: 92, icon: '🟨', description: 'Async/await, DOM manipulation, state logic' },
    { id: 3, name: 'Vite', category: 'Tools', proficiency: 89, icon: '⚡', description: 'Fast build tooling, HMR, React bundling' },
    { id: 4, name: 'CSS3 / Modern Styling', category: 'Frontend', proficiency: 95, icon: '🎨', description: 'Theme switching, Glassmorphism, Responsive Grid' },
    { id: 5, name: 'HTML5 & Semantic Web', category: 'Frontend', proficiency: 96, icon: '🌐', description: 'Accessibility (a11y), clean document hierarchy' },
    { id: 6, name: 'Node.js & Express', category: 'Backend', proficiency: 82, icon: '🟩', description: 'REST API endpoints, middleware routing' },
    { id: 7, name: 'Git & GitHub', category: 'Tools', proficiency: 88, icon: '📦', description: 'Version control, repository management' },
    { id: 8, name: 'Responsive UI Design', category: 'Frontend', proficiency: 94, icon: '📱', description: 'Mobile-first design, adaptive layouts' }
  ];

  const bioData = {
    title: 'Computer Engineering Student & Web Technology Enthusiast',
    bio: 'I am a computer engineering student at Devang Patel Institute of Advance Technology and Research with a strong passion for modern web technologies and user experience design. I focus on creating clean, reusable React components and client-side routing architectures.',
    education: [
      { degree: 'B.Tech in Computer Engineering', institution: 'Devang Patel Institute of Advance Technology and Research', year: '2024 - Present' }
    ],
    highlights: [
      { icon: '🚀', value: '15+', label: 'Projects Built' },
      { icon: '⭐', value: '6.51', label: 'Cumulative CGPA' },
      { icon: '💻', value: '2+', label: 'Years Coding' },
      { icon: '🎯', value: '100%', label: 'Dedication' }
    ]
  };

  const contactInfo = {
    email: 'chiragnakum21@gmail.com',
    phone: '+91 8160415162',
    location: 'Gujarat, India',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com'
  };

  return (
    <div className={`app-container ${themeMode}-theme`}>
      <NavBar
        themeMode={themeMode}
        onToggleTheme={toggleThemeMode}
      />

      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                studentInfo={studentInfo}
                bioData={bioData}
                skillsData={skillsData}
                themeColor={headerThemeColor}
                onThemeChange={setHeaderThemeColor}
              />
            }
          />
          <Route path="/projects" element={<Projects />} />
          <Route path="/tasks" element={<TaskManager />} />
          <Route path="/contact" element={<Contact contactInfo={contactInfo} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer
        contactInfo={contactInfo}
        studentName={studentInfo.studentName}
        copyrightYear={new Date().getFullYear()}
      />
    </div>
  );
}
