import React from "react";
import myProfile from "./my_profile.jpg";



const ProfileCard = () => {
  const [visible, setVisible] = React.useState(false);
  const [position, setPosition] = React.useState({ x: 0, y: 0 });
  const divRef = React.useRef(null);

  const handleMouseMove = (e) => {
    const bounds = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - bounds.left, y: e.clientY - bounds.top });
  };

  return (
    <div className="bg-black min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      {/* Animated Dark Background */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute w-[200%] h-[200%] bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 animate-background-move opacity-30"></div>
      </div>

      <div
        ref={divRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setVisible(true)}
        onMouseLeave={() => setVisible(false)}
        className="relative w-[600px] h-[400px] rounded-xl p-px bg-gray-950/90 backdrop-blur-md text-gray-800 overflow-hidden shadow-lg cursor-pointer flex items-center justify-center"
      >
        {/* Mouse-following Glow */}
        <div
          className={`pointer-events-none blur-3xl rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-300 w-60 h-60 absolute z-0 transition-opacity duration-500 ${
            visible ? "opacity-100" : "opacity-0"
          }`}
          style={{ top: position.y - 80, left: position.x - 80 }}
        />

        {/* Card Content */}
        <div className="relative z-10 bg-gray-900/90 p-6 h-[90%] w-[90%] rounded-[11px] flex flex-col items-center justify-center text-center">
          {/* Profile Image */}
          <img
            src={myProfile}
            alt="Profile Avatar"
            className="w-32 h-32 rounded-full shadow-md mb-4"
          />
          
          {/* Name and Title */}
          <h2 className="text-2xl font-bold text-white mb-1">Eswaran Nanthaluxsan</h2>
          <p className="text-sm text-indigo-500 font-medium mb-4">Electrical Engineer & Machine Learning Enthusiast</p>
          
          {/* Description */}
          <p className="text-sm text-slate-400 mb-4 max-w-[450px]">
            Passionate about learning and exploring new technologies, I enjoy solving real-world problems through innovative and efficient solutions. I aim to create scalable systems, write clean code, and continuously improve my skills in electrical and machine learning engineering, contributing to meaningful projects with impact
          </p>

          {/* Social Icons */}
          <div className="flex space-x-4 text-xl text-slate-400">
            <a href="#" target="_blank" className="hover:-translate-y-0.5 transition">
              {/* GitHub Icon */}
            </a>
            <a href="#" target="_blank" className="hover:-translate-y-0.5 transition">
              {/* LinkedIn Icon */}
            </a>
          </div>
        </div>
      </div>

      {/* Tailwind Custom Animation */}
      <style>
        {`
          @keyframes background-move {
            0% { transform: translate(-25%, -25%) rotate(0deg); }
            50% { transform: translate(-20%, -20%) rotate(45deg); }
            100% { transform: translate(-25%, -25%) rotate(0deg); }
          }
          .animate-background-move {
            animation: background-move 15s linear infinite;
          }
        `}
      </style>
    </div>
  );
};

export default ProfileCard;
