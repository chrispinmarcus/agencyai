import React, { useState, useRef } from "react";

const ServicesCard = ({ service }) => {
  const [visible, setVisible] = useState(false);
  const gradientRef = useRef(null);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (gradientRef.current) {
      gradientRef.current.style.left = `${x - 150}px`;
      gradientRef.current.style.top = `${y - 150}px`;
    }
  };

  return (
    <div
      className="relative overflow-hidden max-w-lg m-2 sm:m-4 rounded-xl border border-gray-200 dark:border-gray-700 shadow-xl shadow-gray-100 dark:shadow-white/10 cursor-pointer transition-transform duration-300 hover:scale-105"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {/* Gradient Blur Circle */}
      <div
        ref={gradientRef}
        className={`pointer-events-none absolute w-[300px] h-[300px] rounded-full blur-3xl bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500 transition-opacity duration-300 ${
          visible ? "opacity-70" : "opacity-0"
        }`}
        style={{ left: "-150px", top: "-150px" }}
      />

      {/* Card Content */}
      <div className="relative z-10 flex items-center gap-6 p-6 bg-white dark:bg-gray-900 rounded-xl transition-colors duration-300">
        <div className="bg-gray-100 dark:bg-gray-700 rounded-full p-3 flex items-center justify-center">
          <img
            src={service.icon}
            alt={service.title}
            className="w-14 h-14 object-contain"
          />
        </div>

        <div className="flex-1">
          <h3 className="font-bold text-lg mb-2 text-gray-800 dark:text-white">
            {service.title}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
            {service.description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ServicesCard;
