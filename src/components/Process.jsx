import React from 'react';
import { BookOpen, Briefcase, Trophy, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Process = () => {
  const steps = [
    {
      icon: BookOpen,
      title: "Comprehensive Training",
      description: "Learn from industry experts with hands-on projects, real-world scenarios, and personalized mentorship.",
      features: ["Expert Instructors", "Practical Projects", "24/7 Support", "Interactive Learning"],
      color: "from-blue-500 to-indigo-600"
    },
    {
      icon: Briefcase,
      title: "Industry Internship",
      description: "Gain real experience working on live projects with our partner companies and build your professional portfolio.",
      features: ["Live Projects", "Industry Exposure", "Professional Network", "Skill Validation"],
      color: "from-purple-500 to-pink-600"
    },
    {
      icon: Trophy,
      title: "Certified Professional",
      description: "Graduate as a certified professional ready for the job market with our placement support and career guidance.",
      features: ["Industry Certification", "Career Guidance", "Placement Support", "Alumni Network"],
      color: "from-orange-500 to-red-600"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 mt-10">
            Your Journey to
            <span className="bg-gradient-to-r from-blue-400 to-orange-400 bg-clip-text text-transparent"> Professional Success</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Our proven 3-step methodology has helped thousands of students transform from beginners to industry-ready professionals
          </p>
        </div>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden md:block absolute top-24 left-1/2 transform -translate-x-1/2 w-2/3 h-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-orange-500"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div key={index} className="relative group">
                  {/* Step Number */}
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg z-10">
                    {index + 1}
                  </div>

                  <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/10 transition-all duration-500 transform hover:-translate-y-2 border border-white/10 mt-8">
                    <div className={`w-16 h-16 bg-gradient-to-r ${step.color} rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-4 text-center">{step.title}</h3>
                    <p className="text-gray-300 text-center mb-6 leading-relaxed">{step.description}</p>

                    <div className="space-y-3">
                      {step.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center text-gray-300">
                          <div className={`w-2 h-2 bg-gradient-to-r ${step.color} rounded-full mr-3`}></div>
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Arrow for mobile */}
                  {index < steps.length - 1 && (
                    <div className="md:hidden flex justify-center mt-6">
                      <ArrowRight className="w-8 h-8 text-blue-400 rotate-90" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600/20 to-orange-600/20 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-4">Ready to Start Your Transformation?</h3>
            <p className="text-gray-300 mb-6">Join thousands of successful professionals who started their journey with Nettms</p>
            <Link to='/contact'><button className="bg-gradient-to-r from-green-600 to-teal-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-blue-700 hover:to-orange-700 transition-all duration-300 transform hover:scale-105 flex items-center gap-2 mx-auto">
              Begin Your Journey Today
              <ArrowRight className="w-5 h-5" />
            </button></Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;