import React, { useState } from "react";

const EducationCard = () => {
  const [transformStyle, setTransformStyle] = useState("");
  const [glowStyle, setGlowStyle] = useState({ opacity: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateY = ((x - centerX) / centerX) * 15;
    const rotateX = -((y - centerY) / centerY) * 15;

    setTransformStyle(
      `perspective(1000px) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`
    );

    setGlowStyle({
      opacity: 1,
      backgroundImage: `
        radial-gradient(
          circle at ${x}px ${y}px,
          #ffffff40,
          #0000000d
        )
      `,
    });
  };

  const handleMouseLeave = () => {
    setTransformStyle("perspective(1000px) rotateY(0deg) rotateX(0deg)");
    setGlowStyle({ opacity: 0 });
  };

  return (
    <div className="bg-gray-900 h-screen flex items-center justify-center overflow-hidden">
      
      {/* DARKER Card */}
      <div
        className="relative w-96 h-[500px] bg-gradient-to-br from-gray-800 via-gray-900 to-black 
        rounded-2xl shadow-2xl cursor-pointer transition-all duration-300 ease-out flex items-center justify-center"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ transform: transformStyle }}
      >

        {/* Glow */}
        <div
          className="absolute inset-0 rounded-2xl transition-opacity duration-300 pointer-events-none"
          style={glowStyle}
        ></div>

        {/* Content */}
        <div className="text-white text-center px-6 relative z-10 space-y-6">
          
          {/* Title + underline */}
          <div>
            <h2 className="text-3xl font-bold tracking-wide">Education</h2>
            <div className="mx-auto mt-1 w-16 border-b-2 border-white opacity-80"></div>
          </div>

          {/* University */}
          <div>
            <h3 className="text-xl font-extrabold text-white drop-shadow-md">
              University of Moratuwa
            </h3>

            <p className="text-sm text-gray-300 font-medium">
              Jan 2020 – July 2024 • Moratuwa, Sri Lanka
            </p>

            <p className="mt-2 text-sm leading-relaxed">
              <span className="text-teal-200 font-semibold">
                BSc. Eng (Hons) – Electrical Engineering
              </span>
              <br />
              GPA:&nbsp;
              <span className="text-purple-300 font-bold">
                3.75 / 4.20
              </span>{" "}
              <span className="text-gray-300">(3.73/4)</span>
              <br />
              Class:&nbsp;
              <span className="text-emerald-300 font-extrabold">First Class</span>
            </p>
          </div>

          {/* School */}
          <div>
            <h3 className="text-xl font-extrabold text-white drop-shadow-md">
              Jaffna Hindu College
            </h3>

            <p className="text-sm text-gray-300 font-medium">
              2011 – 2018 • Jaffna, Sri Lanka
            </p>

            <p className="mt-2 text-sm leading-relaxed">
              GCE A/L Physical Science: Z-Score&nbsp;
              <span className="text-purple-300 font-bold">1.9598</span>
              &nbsp;—&nbsp;
              <span className="text-emerald-300 font-bold">2A B</span>
              <br />
              GCE O/L:&nbsp;
              <span className="text-pink-300 font-bold">8A B</span>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default EducationCard;
