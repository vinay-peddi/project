import React from 'react';
import { ArrowRight, Play, Users, Award, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-200 via-blue-500 to-slate-800">
      
      {/* Background Video (Left Side, robot visible & thick) */}
      <div className="absolute inset-y-0 left-0 w-1/2 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover mix-blend-multiply opacity-100 filter contrast-150 brightness-125 drop-shadow-lg"
        >
          <source src="https://res.cloudinary.com/deyfsl3w8/video/upload/v1756467295/145864-787701151_a5cfaw.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        {/* Gradient Overlay for smooth fade into content */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/70 to-transparent"></div>
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        ></div>
      </div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-blue-500/20 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-32 right-16 w-32 h-32 bg-orange-500/20 rounded-full blur-xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-purple-500/20 rounded-full blur-xl animate-pulse delay-500"></div>

      {/* Content (moved to right side) */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center md:text-left md:ml-[45%]">
        <div className="mb-8 mt-28 inline-flex items-center gap-2 bg-blue-500 backdrop-blur-sm rounded-full px-6 py-3 text-white/90 border border-white/20">
          <Award className="w-5 h-5 text-orange-400" />
          <span className="text-sm font-medium">
            Best Training Institute
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Transform Your Career with
          <span className="bg-gradient-to-r from-blue-300 to-orange-500 bg-clip-text text-transparent block">
            Nettms Urban Habitat
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl leading-relaxed">
          Master in-demand skills with our comprehensive courses in Full Stack
          Development, Medical Billing/Coding, and Digital Marketing, Building
          Information Modelling (BIM).
          <strong className="text-white">
            {' '}
            Get trained, gain real experience, and become a professional
          </strong>{' '}
          with our proven 3-step methodology.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-start items-center mb-12">
          <Link to="./contact">
            <button className="group bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl flex items-center gap-2">
              Start Your Journey Today
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>

          <Link to="./stories">
            <button className="group flex items-center gap-3 text-white hover:text-blue-400 transition-colors duration-300">
              <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-blue-600/20 transition-colors duration-300">
                <Play className="w-5 h-5 ml-1" />
              </div>
              <span className="font-medium">Watch Success Stories</span>
            </button>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 max-w-xl mb-10">
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <Users className="w-6 h-6 text-blue-400 mr-2" />
              <span className="text-3xl font-bold text-white">500+</span>
            </div>
            <p className="text-gray-400">Students Trained</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <Award className="w-6 h-6 text-orange-400 mr-2" />
              <span className="text-3xl font-bold text-white">95%</span>
            </div>
            <p className="text-gray-400">Success Rate</p>
          </div>
      
        </div>
      </div>
    </section>
  );
};

export default Hero;
