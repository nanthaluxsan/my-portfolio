// SkillsGrid.jsx
import React from "react";

// Skill icons (replace URLs if you have preferred ones)
const skillsData = [
  {
    category: "Programming Languages",
    skills: [
      { name: "Python", icon: "https://cdn-icons-png.flaticon.com/512/5968/5968350.png" },
      { name: "MATLAB", icon: "https://upload.wikimedia.org/wikipedia/commons/2/21/Matlab_Logo.png" },
      { name: "C++", icon: "https://cdn-icons-png.flaticon.com/512/6132/6132222.png" },
      { name: "Java", icon: "https://cdn-icons-png.flaticon.com/512/226/226777.png" },
      { name: "JavaScript", icon: "https://cdn-icons-png.flaticon.com/512/5968/5968292.png" }, 
    ],
  },
  {
    category: "Web & Software Technologies",
    skills: [
      { name: "React", icon: "https://cdn-icons-png.flaticon.com/512/1126/1126012.png" },
      { name: "HTML", icon: "https://cdn-icons-png.flaticon.com/512/732/732212.png" },
      { name: "CSS", icon: "https://cdn-icons-png.flaticon.com/512/732/732190.png" },
      { name: "JavaScript", icon: "https://cdn-icons-png.flaticon.com/512/5968/5968292.png" },
      { name: "Tailwind CSS", icon: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg" },
      { name: "Flask", icon: "https://cdn.worldvectorlogo.com/logos/flask.svg" },
    ],
  },
  {
    category: "Data Science & Machine Learning",
    skills: [
      { name: "TensorFlow", icon: "https://upload.wikimedia.org/wikipedia/commons/2/2d/Tensorflow_logo.svg" },
      { name: "PyTorch", icon: "https://upload.wikimedia.org/wikipedia/commons/1/10/PyTorch_logo_icon.svg" },
      { name: "Scikit-learn", icon: "https://scikit-learn.org/stable/_static/scikit-learn-logo-small.png" },
      { name: "Pandas", icon: "https://pandas.pydata.org/static/img/pandas_mark.svg" },
      { name: "NumPy", icon: "https://numpy.org/images/logo.svg" },
      { name: "Matplotlib", icon: "https://logo.svgcdn.com/logos/matplotlib-icon.png" },
    ],
  },
  {
    category: "Database Systems",
    skills: [
      { name: "MySQL", icon: "https://upload.wikimedia.org/wikipedia/en/d/dd/MySQL_logo.svg" },
    ],
  },
  {
    category: "DevOps & Version Control",
    skills: [
      { name: "Docker", icon: "https://cdn-icons-png.flaticon.com/512/919/919853.png" },
      { name: "Git", icon: "https://cdn-icons-png.flaticon.com/512/2111/2111288.png" },
    ],
  },
  // Add more categories if needed...
];

const SkillsGrid = () => {
  return (
    <section className="py-12 bg-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16 pt-32">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            My Skills
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Here are some of the tools, technologies, and specialized areas I work with.
          </p>
        </div>

        {/* Skills by Category */}
        {skillsData.map((category) => (
          <div key={category.category} className="mb-12">
            <h3 className="text-xl font-semibold text-white mb-6">{category.category}</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {category.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="bg-gray-800 rounded-2xl p-4 flex flex-col items-center justify-center hover:scale-105 transition-transform duration-300 shadow-sm hover:shadow-lg"
                >
                  <img
                    src={skill.icon}
                    alt={skill.name}
                    className="h-12 w-12 mb-2 object-contain"
                  />
                  <span className="text-gray-200 text-sm font-medium text-center">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillsGrid;
