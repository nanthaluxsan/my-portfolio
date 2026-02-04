import React from "react";
import { FaTrophy, FaBook, FaFileAlt } from "react-icons/fa";

const achievements = [
  { title: "HackerRank Coding Competition", subtitle: "Participation", years: "2019, 2023" },
  { title: "Mathematics Olympiad", subtitle: "Zonal Level", years: "2012, 2013, 2014" },
  { title: "Mathematics Quiz", subtitle: "Zonal Level", years: "2013" },
  { title: "Football", subtitle: "Zonal Level", years: "2012, 2013, 2014, 2015" },
];

const courses = [
  { title: "IBM Machine Learning - Professional Certificate", link: "https://coursera.org/verify/professional-cert/RYCHXJ4DDMY3", year: "2024" },
  { title: "Mastering PyTorch", link: "https://www.udemy.com/certificate/UC-e8b94970-b59a-4829-b049-50ee78bbbc8a/", year: "2024" },
  { title: "Supervised Machine Learning: Regression", link: "https://www.coursera.org/account/accomplishments/verify/33SNA4L9WYJW", year: "2024" },
  { title: "Deep Learning Specialization", link: "https://www.coursera.org/specializations/deep-learning", year: "2024" },
  { title: "Introduction to TensorFlow for AI, ML & DL", link: "https://www.coursera.org/learn/introduction-tensorflow", year: "2024" },
  { title: "Applied Data Science with Python", link: "https://www.coursera.org/specializations/data-science-python", year: "2024" },
  { title: "Data Science and Machine Learning Bootcamp", link: "https://www.udemy.com/course/data-science-and-machine-learning-bootcamp-with-r/", year: "2024" },
  { title: "Intelligent Document Processing (IDP) - SenzMate Bootcamp", link: "#", year: "2024" },
];

const publications = [
  {
    title: "Cyberattack Detection and Classification of Power Converters in Islanded Microgrids Using Deep Learning Approaches",
    journal: "Journal Paper, Electronics (MDPI), 2025",
    link: "https://doi.org/10.3390/electronics14173409",
  },
];

const MyAchievementsCoursesPublications = () => {
  return (
    <div className="bg-gray-900 min-h-screen pt-20 px-6">
      <div className="flex flex-col md:flex-row md:space-x-8 space-y-8 md:space-y-0">

        {/* Left Column: Publications + Achievements stacked */}
        <div className="flex flex-col flex-1 space-y-8">
          
          {/* Publications Card */}
          <div className="bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-6 text-white text-center md:text-left">Publications</h2>
            <div className="space-y-4">
              {publications.map((pub, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <FaFileAlt className="text-red-400 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-red-400">
                      <a
                        href={pub.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline text-red-300"
                      >
                        {pub.title}
                      </a>
                    </h3>
                    <p className="text-sm text-gray-400">{pub.journal}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements Card */}
          <div className="bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-6 text-white text-center md:text-left">Achievements</h2>
            <div className="space-y-4">
              {achievements.map((item, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <FaTrophy className="text-yellow-400 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-100">{item.title}</h3>
                    <p className="text-sm text-gray-400">{item.subtitle}</p>
                    <p className="text-sm text-gray-400">{item.years}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Courses */}
        <div className="flex-1">
          <div className="bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-6 text-white text-center md:text-left">Courses</h2>
            <div className="space-y-4">
              {courses.map((course, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <FaBook className="text-green-400 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-green-400">
                      <a
                        href={course.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline text-green-300"
                      >
                        {course.title}
                      </a>
                    </h3>
                    <p className="text-sm text-gray-400">{course.year}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default MyAchievementsCoursesPublications;
