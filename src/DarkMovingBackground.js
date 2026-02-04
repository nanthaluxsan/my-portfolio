// DarkMovingBackground.jsx
import React from "react";

const DarkMovingBackground = () => {
  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10
                    bg-gradient-to-r from-gray-900 via-gray-800 to-gray-950
                    bg-[length:200%_200%] animate-gradient-move">
    </div>
  );
};

export default DarkMovingBackground;
