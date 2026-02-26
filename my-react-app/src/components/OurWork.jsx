import React from "react";
import Title from "./Title";
import assets from "../assets/assets";

const OurWork = () => {
  const workData = [
    {
      title: "Mobile App Marketing",
      description:
        "We turn bold ideas into powerful digital solutions that connect and engage your audience.",
      image: assets.work_mobile_app,
    },
    {
      title: "Dashboard Management",
      description:
        "We help you execute your strategy efficiently and deliver measurable results.",
      image: assets.work_dashboard_management,
    },
    {
      title: "Fitness App Promotion",
      description:
        "We create marketing strategies that increase visibility and drive real growth.",
      image: assets.work_fitness_app,
    },
  ];

  return (
    <section
      id="our-work"
      className="relative flex flex-col items-center
      px-6 sm:px-12 lg:px-24 xl:px-40
      py-32
      bg-gradient-to-br from-gray-50 via-white to-indigo-50
      dark:from-gray-900 dark:via-black dark:to-gray-950
      text-gray-800 dark:text-white
      overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute -top-24 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-40 animate-pulse"></div>

      {/* Title */}
      <div className="relative z-10 text-center max-w-3xl animate-fadeUp">
        <Title
          title="Our Latest Work"
          desc="From strategy to execution, we craft digital solutions that move your business forward."
        />
      </div>

      {/* Cards */}
      <div className="relative z-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-10 w-full max-w-6xl mt-16">
        {workData.map((work, index) => (
          <div
            key={index}
            className="group relative bg-white/70 dark:bg-white/5
            backdrop-blur-xl border border-gray-200/60 dark:border-white/10
            rounded-2xl overflow-hidden
            shadow-md hover:shadow-xl
            transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]
            hover:-translate-y-2 animate-fadeUp"
            style={{ animationDelay: `${index * 150}ms` }}
          >
            {/* Image */}
            <div className="overflow-hidden">
              <img
                src={work.image}
                alt={work.title}
                className="w-full h-56 object-cover
                transition-transform duration-700 ease-out
                group-hover:scale-105"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <h3
                className="text-xl font-semibold mb-3
                transition-colors duration-300
                group-hover:text-primary"
              >
                {work.title}
              </h3>

              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                {work.description}
              </p>

              {/* Animated Line */}
              <div
                className="mt-5 h-[2px] w-0 bg-primary
                transition-all duration-500 ease-out
                group-hover:w-20 rounded-full"
              ></div>
            </div>

            {/* Soft Hover Glow */}
            <div
              className="absolute inset-0 rounded-2xl
              opacity-0 group-hover:opacity-100
              transition duration-500
              bg-gradient-to-tr from-primary/5 via-transparent to-primary/5
              pointer-events-none"
            ></div>
          </div>
        ))}
      </div>

      {/* Custom Animation Style */}
      <style>
        {`
          .animate-fadeUp {
            animation: fadeUp 0.8s ease forwards;
            opacity: 0;
            transform: translateY(30px);
          }

          @keyframes fadeUp {
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </section>
  );
};

export default OurWork;
