import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import ProfileCard from "./ProfileCard";
import SkillsGrid from "./SkillsGrid";
import ExperienceTimeline from "./ExperienceTimeline";
import MyAchievementsAndCourses from "./achievements";
import EducationCard from "./EducationCard";
import ProjectCarousel from "./ProjectCarousel";
import ContactCard from "./ContactCard";

const App = () => {
  return (
    <Router>
      <div className="bg-gray-900 text-white min-h-screen">
        {/* Navbar */}
        <Navbar />

        <Routes>
          <Route path="/" element={<ProfileCard />} />
          <Route path="/skills" element={<SkillsGrid />} />
          <Route path="/experience" element={<ExperienceTimeline />} />
          <Route path="/achievements" element={<MyAchievementsAndCourses />} />
          <Route path="/education" element={<EducationCard />} />
          <Route path="/projects" element={<ProjectCarousel />} />
          <Route path="/contact" element={<ContactCard />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
