import React from 'react';
import { FaCheckCircle, FaBolt, FaArrowRight } from 'react-icons/fa';

export default function OpportunitySection() {
  return (
    <section className="bg-gradient-to-r from-blue-700 to-gray-700 text-white py-16 px-4 text-center">
      {/* Header */}
      <div className="max-w-3xl mx-auto">
        <div className="text-4xl font-bold mb-4">
          🚀 Don't Miss This{' '}
          <span className="text-yellow-400">Life-Changing Opportunity!</span>
        </div>
        <p className="text-lg text-gray-300 mb-8">
          Transform your career, unlock premium salaries, and join the elite circle of Full Stack developers. Your future starts with one click
        </p>

        {/* CTA Button */}
        <div className="mb-8">
         <a href='https://docs.google.com/forms/d/e/1FAIpQLSdy_odWWNNc04jsqoTkbyHwOtzSsczo8BfMmWMzYPONtKGy8Q/viewform'><button className="bg-gradient-to-r from-orange-500 to-pink-500 hover:opacity-90 text-white font-semibold py-4 px-8 rounded-full text-lg inline-flex items-center gap-3 transition">
            👉 Register for Free Now 👈 <FaArrowRight />
          </button></a>
        </div>

        {/* Features */}
        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-200 mb-4">
          <div className="flex items-center gap-2">
            <FaCheckCircle className="text-green-400" />
            No Credit Card Required
          </div>
          <div className="flex items-center gap-2">
            <FaCheckCircle className="text-green-400" />
            Instant Access
          </div>
          <div className="flex items-center gap-2">
            <FaCheckCircle className="text-green-400" />
            100% Free
          </div>
        </div>

        {/* Bottom Line */}
        <p className="text-sm text-gray-400 mt-4">
          <FaBolt className="inline-block text-orange-400 mr-1" />
          Join 10,000+ developers who transformed their careers with our guidance
        </p>
      </div>
    </section>
  );
}
