import React from 'react';
import { FaUserTie, FaCode, FaLaptopCode, FaBullseye } from 'react-icons/fa';
import OpportunitySection from './OpportunitySection';

export default function Webinar_Benefits() {
  return (
    <div>
      {/* Heading */}
      <div className="text-center py-12 border-t-4 border-purple-600">
        <h2 className="text-3xl md:text-4xl font-bold">
          <span role="img" aria-label="gift">🎁</span>{' '}
          <span className="text-green-600">Exclusive</span>{' '}
          <span className="text-purple-600">Webinar Benefits</span>
        </h2>
        <p className="mt-4 text-gray-700 text-base md:text-lg">
          This isn't just another webinar – it's your complete transformation blueprint
        </p>
      </div>

      {/* Benefits Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-6 py-12 max-w-7xl mx-auto">
        {[
          {
            icon: <FaUserTie className="text-white text-3xl" />,
            title: "Learn from Industry Legends",
            desc: "Real-time experts with 10+ years building enterprise applications",
          },
          {
            icon: <FaCode className="text-white text-3xl" />,
            title: "Complete Project Walkthrough",
            desc: "Understand end-to-end flow from database design to deployment",
          },
          {
            icon: <FaLaptopCode className="text-white text-3xl" />,
            title: "Live Full Stack Demo",
            desc: "Build your first MERN application during the session",
          },
          {
            icon: <FaBullseye className="text-white text-3xl" />,
            title: "Career Acceleration Guide",
            desc: "Resume optimization, interview strategies, and job placement tips",
          },
        ].map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center text-center gap-4 p-6 bg-blue-50 rounded-2xl shadow-md w-full min-h-[220px]"
          >
            <div className="bg-gradient-to-tr from-blue-600 to-indigo-500 p-4 rounded-full">
              {item.icon}
            </div>
            <div>
              <h4 className="font-bold text-xl">{item.title}</h4>
              <p className="text-base text-gray-600">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <OpportunitySection />
    </div>
  );
}
