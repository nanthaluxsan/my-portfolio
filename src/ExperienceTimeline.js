import React from "react";

const experienceData = [
  {
    title: "Contract Lecturer",
    date: "July 2024 - present",
    location: "University of Moratuwa, Colombo, Sri Lanka",
    description:
      "Delivered tutorials and practical sessions for undergraduate Electrical Engineering courses. Enhanced student engagement using modern teaching methods. Analyzed student performance to improve strategies and course content. Shared innovative teaching approaches in departmental meetings with positive feedback.",
  },
  {
    title: "Trainee Engineer",
    date: "Jan 2023 - March 2023",
    location: "Ceylon Electricity Board (CEB), Colombo, Sri Lanka",
    description:
      "Assisted in designing and analyzing electrical systems for improved reliability. Implemented methods to enhance system performance and safety. Analyzed power distribution data to optimize energy usage. Presented findings to senior engineers with commendations for clear communication.",
  },
  {
    title: "Trainee Engineer",
    date: "March 2023 - July 2023",
    location: "IPDColombo(Pvt) Ltd, Colombo, Sri Lanka",
    description:
      "Designed low-voltage distribution boards focusing on efficient layouts. Optimized board designs to streamline manufacturing and ensure reliability. Conducted load analysis and circuit design for energy efficiency and safe operation.",
  },
];

const ExperienceBoxesBlue = () => {
  const titleColor = "text-blue-600 dark:text-sky-400"; // applied to all titles
  const companyColor = "text-blue-600 dark:text-sky-400"; // applied to all company names

  return (
    <section className="bg-gray-900 text-gray-300 min-h-screen pt-28 px-6">
      {/* Heading */}
      <h2 className="text-3xl font-bold text-center text-white mb-12">Experience</h2>

      {/* First row: 2 boxes */}
      <div className="flex flex-col md:flex-row justify-center gap-8 md:gap-16 mb-8 pt-12">
        {experienceData.slice(0, 2).map((item, index) => (
          <div
            key={index}
            className="p-4 rounded-lg bg-gray-800 shadow-lg transition-transform duration-300 max-w-md text-center hover:scale-105 hover:shadow-blue-500/50"
          >
            <time className="text-xs font-medium text-gray-400">{item.date}</time>
            <h3 className={`text-base font-bold mt-1 ${titleColor}`}>{item.title}</h3>
            <h4 className={`text-sm mt-1 ${companyColor}`}>{item.location}</h4>
            <p className="mt-2 text-sm text-justify">{item.description}</p>
          </div>
        ))}
      </div>

      {/* Second row: 1 box centered */}
      <div className="flex justify-center pt-6">
        <div className="p-4 rounded-lg bg-gray-800 shadow-lg transition-transform duration-300 max-w-md text-center hover:scale-105 hover:shadow-blue-500/50">
          <time className="text-xs font-medium text-gray-400">{experienceData[2].date}</time>
          <h3 className={`text-base font-bold mt-1 ${titleColor}`}>{experienceData[2].title}</h3>
          <h4 className={`text-sm mt-1 ${companyColor}`}>{experienceData[2].location}</h4>
          <p className="mt-2 text-sm text-justify">{experienceData[2].description}</p>
        </div>
      </div>
    </section>
  );
};

export default ExperienceBoxesBlue;
