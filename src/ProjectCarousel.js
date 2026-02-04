import { useState } from "react";
import projects from "./projects";

export default function ProjectCarousel() {
  const [index, setIndex] = useState(0);
  const [showFull, setShowFull] = useState(false);

  // Navigate to previous project
  const prevProject = () => {
    setIndex((index - 1 + projects.length) % projects.length);
    setShowFull(false);
  };

  // Navigate to next project
  const nextProject = () => {
    setIndex((index + 1) % projects.length);
    setShowFull(false);
  };

  const project = projects[index];

  return (
    <div className="bg-gray-900 min-h-screen flex items-center justify-center p-6">
      <div className="flex items-center space-x-4">

        {/* Left Button */}
        <button
          onClick={prevProject}
          className="bg-gray-700 text-white p-3 rounded-full hover:bg-gray-600"
        >
          ◀
        </button>

        {/* Project Card */}
        <div className="w-full max-w-xl px-8 py-6 bg-gray-800 rounded-lg shadow-md transition-all duration-300">
          {/* Top Row: Date and Tag */}
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-400">{project.date}</span>
            <span className="px-3 py-1 text-sm font-bold text-white bg-gray-600 rounded">Project</span>
          </div>

          {/* Project Title and Tools */}
          <div className="mt-2">
            <h2 className="text-xl font-bold text-white">{project.title}</h2>
            <p className="mt-2 text-gray-400 text-sm">Tools: {project.tools}</p>
          </div>

          {/* Read More and Avatar */}
          <div className="flex items-center justify-between mt-4">
            <button
              onClick={() => setShowFull(!showFull)}
              className="text-blue-400 hover:underline"
            >
              {showFull ? "Show Less" : "Read More"}
            </button>

            <div className="flex items-center">
              <img
                className="w-10 h-10 rounded-full mx-4"
                src={project.avatar}
                alt={project.author}
              />
              <span className="font-bold text-gray-200">{project.author}</span>
            </div>
          </div>

          {/* Full Description Section */}
          {showFull && (
            <div className="mt-4 text-gray-300">
              <ul className="list-disc list-inside">
                {project.description.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Right Button */}
        <button
          onClick={nextProject}
          className="bg-gray-700 text-white p-3 rounded-full hover:bg-gray-600"
        >
          ▶
        </button>

      </div>
    </div>
  );
}
