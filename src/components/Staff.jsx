import React, { useRef, useEffect } from 'react';
import { useKeenSlider } from 'keen-slider/react';
import 'keen-slider/keen-slider.min.css';
import { Star, Quote, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const testimonials = [
  {
    name: "Vijayababu Nettem",
    role: "Founder & CEO of Nettms",
    course: "37+ Years in Project & Contract Management .",
    content: "Overall 37+ years in project & contract management and 12+ years experience in Gulf",
    salary: "100% Success Rate",
    Place:"Project Management,Business Development",
    rating: 5,
  },
  {
    name: "Engineer Krishna",
    role: "Project Controls Specialist",
    course: "Managed ₹500+ Cr Projects in Gulf",
    content: "Managed ₹500+ Cr projects in Gulf.",
    salary: "100% Success Rate",
    Place:"Project Controls,International Projects",
    rating: 5
  },
  {
    name: "K.Shiva Sai Teja",
    role: " IT Head and Full Stack Development Trainer",
    course: "5 years in React,Node.js,Gen AI,DevOPs",
    content: "5 years in React, Node, DevOps.",
    salary: "100% Success Rate",
    Place:"React.js,Node.js,Gen AI,DevOPs,Cloud Technologies",
    rating: 5
  },
  {
    name: "Meghana.J",
    role: "Developer",
    course: "1 Year in Full Stack Development",
    content: "1 Year in Full Stack Development.",
    salary: "100% Success Rate",
    Place:"MERN Stack,JavaScript,HTML,CSS",
    rating: 5
  },
  {
    name: "Sravanthi",
    role: "Software Developer",
    course: "10 years in Software Development",
    content: "10 years in Software Development.",
    salary: "100% Success Rate",
    Place:"Java,Python,Full Stack Development",
    rating: 5
  },
  {
    name: "Anjali",
    role: "Full Stack Developer and Trainer",
    course: "2 years in full Stack Development",
    content: "2 years in full Stack Development.",
    salary: "100% Success Rate",
    Place:"MERN Stack,JavaScript,HTML,CSS",
    rating: 5
  },
  {
    name: "Rithish",
    role: "Medical Billing and Coding Trainer",
    course: "3 years in Medical Billing and Coding",
    content: "3 years in Medical Billing and Coding.",
    salary: "100% Success Rate",
    Place:"Medical Billing and Coding ",
    rating: 5
  },
];

const Staff = () => {
  const sliderRef = useRef(null);
  const [sliderInstanceRef, slider] = useKeenSlider({
    loop: true,
    renderMode: 'performance',
    slides: {
      perView: 1,
      spacing: 15,
    },
    breakpoints: {
      '(min-width: 768px)': {
        slides: {
          perView: 2,
          spacing: 20,
        },
      },
    },
  });

  // Auto-play effect
  useEffect(() => {
    let interval;
    if (slider) {
      interval = setInterval(() => {
        slider.current?.next();
      }, 3000); 
    }
    return () => clearInterval(interval);
  }, [slider]);

  return (
    <section className="relative py-20 overflow-hidden bg-gradient-to-b from-gray-50 to-white">
      
      {/* 🎈 Downward bubbles animation (covering Trainers -> Success Community) */}
      <div className="absolute top-40 left-0 right-0 bottom-64 pointer-events-none overflow-hidden">
        <div className="bubble bg-blue-400/30"></div>
        <div className="bubble bg-orange-400/30"></div>
        <div className="bubble bg-green-400/30"></div>
        <div className="bubble bg-blue-300/30"></div>
        <div className="bubble bg-orange-300/30"></div>
        <div className="bubble bg-green-300/30"></div>
        <div className="bubble bg-pink-300/30"></div>
        <div className="bubble bg-red-300/30"></div>
        <div className="bubble bg-green-300/30"></div>
        <div className="bubble bg-yellow-300/30"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 mt-10">
            Meet Your 
            <span className="bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent"> Trainers</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Professionals from top companies who've worked on real-world projects and managed teams. They don't just teach theory—they share industry insights.
          </p>
        </div>

        <div ref={sliderInstanceRef} className="keen-slider">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="keen-slider__slide group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-orange-500/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"></div>
              <div className="relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 p-8 border border-gray-100">
                <Quote className="w-10 h-10 text-blue-500/30 mb-4" />
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed italic">"{testimonial.content}"</p>
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-blue-600 font-medium">{testimonial.role}</p>
                    <p className="text-gray-500 text-sm">Experience: {testimonial.course}</p>
                    <p className="text-gray-500 text-sm">Expertise: {testimonial.Place}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                    <TrendingUp className="w-4 h-4" />
                    {testimonial.salary}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 bg-gradient-to-r from-slate-900 to-blue-900 rounded-2xl p-12 text-white relative z-10">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold mb-4">Join Our Success Community</h3>
            <p className="text-xl text-gray-300">Real results from real students who believed in their potential</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-orange-400 mb-2">500+</div>
              <div className="text-gray-300">Students Trained</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-400 mb-2">95%</div>
              <div className="text-gray-300">Placement Success</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-400 mb-2">₹4.5L</div>
              <div className="text-gray-300">Average Salary</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-400 mb-2">250+</div>
              <div className="text-gray-300">Hiring Partners</div>
            </div>
          </div>
          <div className="text-center mt-8">
            <Link to="/contact"><button className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-300 transform hover:scale-105">
              Start Your Success Story Today
            </button></Link>
          </div>
        </div>
      </div>

      {/* Bubble Animation CSS */}
      <style>
        {`
          .bubble {
            position: absolute;
            top: -50px;
            border-radius: 50%;
            animation: floatDown 18s infinite linear;
          }
          .bubble:nth-child(1) { width: 120px; height: 120px; left: 10%; animation-duration: 10s; }
          .bubble:nth-child(2) { width: 90px; height: 90px; left: 25%; animation-duration: 14s; }
          .bubble:nth-child(3) { width: 140px; height: 140px; left: 40%; animation-duration: 18s; }
          .bubble:nth-child(4) { width: 80px; height: 80px; left: 60%; animation-duration: 12s; }
          .bubble:nth-child(5) { width: 100px; height: 100px; left: 75%; animation-duration: 16s; }
          .bubble:nth-child(6) { width: 130px; height: 130px; left: 90%; animation-duration: 10s; }
          .bubble:nth-child(7) { width: 130px; height: 130px; left: 90%; animation-duration: 10s; }
          .bubble:nth-child(8) { width: 130px; height: 130px; left: 0%; animation-duration: 10s; }
          .bubble:nth-child(9) { width: 130px; height: 130px; left: 20%; animation-duration: 10s; }
          .bubble:nth-child(10) { width: 130px; height: 130px; left: 80%; animation-duration: 10s; }
          @keyframes floatDown {
            0% { transform: translateY(0) scale(1); opacity: 0.7; }
            50% { transform: translateY(300px) scale(1.1); opacity: 1; }
            100% { transform: translateY(600px) scale(1); opacity: 0; }
          }
        `}
      </style>
    </section>
  );
};

export default Staff;
