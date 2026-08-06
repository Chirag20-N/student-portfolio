import React from 'react';
import Header from '../components/Header';
import About from '../components/About';
import Skills from '../components/Skills';

export default function Home({ studentInfo, bioData, skillsData, themeColor, onThemeChange }) {
  return (
    <div className="page home-page">
      <Header
        studentName={studentInfo.studentName}
        siteTitle={studentInfo.siteTitle}
        tagline={studentInfo.tagline}
        themeColor={themeColor}
        onThemeChange={onThemeChange}
      />
      <About bioData={bioData} />
      <Skills skills={skillsData} />
    </div>
  );
}
