import React, { useRef, useEffect } from 'react';
import { useKeenSlider } from 'keen-slider/react';
import 'keen-slider/keen-slider.min.css';
import { Star, Quote, Briefcase, TrendingUp } from 'lucide-react';

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "React Developer at Tech Solutions Pvt Ltd",
    course: "Full Stack Development",
    image: "https://static.wixstatic.com/media/1420e2_383c035ad4324d61984f3f445556a4a7~mv2.png/v1/fill/w_154,h_154,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/toolxox-com-roundcorner%20(1).png",
    content: "I was jobless ofter B.Tech for 2 years. After joining Full Stack at Nettms, I got placed in 3 months. The practical approach and live projects made all the difference. Thank you sir!",
    salary: "₹4.5L per annum",
    Place:"Hyderabad",
    rating: 5,
  },
  {
    name: "Yusuf Ahmed",
    role: "BIM Coordinator at Emirates Construction",
    course: "Building Information Modelling(BIM)",
    image: "https://static.wixstatic.com/media/1420e2_88ff815986284d2093372695da401688~mv2.png/v1/fill/w_154,h_154,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Screenshot_2024-01-04_102108-transformed-fotor-20240104105214%20(1).png",
    content: "I'm a civil engineer, now working as a BIM Coordinator in Dubai, thanks to Krishna sir's guidance. The international project exposure during training helped me crack the Dubai job interview",
    salary: "₹8L per annum",
    Place:"Dubai, UAE",
    rating: 5
  },
  {
    name: "Lokesh Reddy",
    role: "Medical Coder at HealthCare Global",
    course: "Medical Billing",
    image: "https://static.wixstatic.com/media/1420e2_76fcbcebe9e04633bd1bcbf4895fc859~mv2.jpg/v1/fill/w_154,h_154,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/WhatsApp%20Image%202025-03-29%20at%2015_11_20_7b1e2c1b%20(1).jpg",
    content: "Their medical billing course helped me land a night-shift job paying ₹25K/month. The US healthcare system training was comprehensive and the placement support was excellent.",
    salary: "₹5L per annum",
    Place:"Bangalore",
    rating: 5
  },
  {
    name: "Rahul Sharama",
    role: "Data Analysis  at Analytics Corp",
    course: "Data Analyst",
    image: "https://static.wixstatic.com/media/1420e2_2e77799300274b3b86ac9866aea915ac~mv2.jpg/v1/fill/w_154,h_154,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/WhatsApp%20Image%202025-03-29%20at%2015_09_edited.jpg",
    content: "The Power BI and Excel training was exactly what I needed. Got placed within 2 months of course completion. The mock interviews really boosted my confidence.",
    salary: "₹4.0L per annum",
    Place:"Hyderabad",
    rating: 5
  },
  {
    name: "Karthik Reddy",
    role: "Full Stack Developer  at Startup",
    course: "Full Stack Development",
    image: "https://static.wixstatic.com/media/1420e2_88d04115391348bd8d5d01aa0e76acd3~mv2.jpg/v1/fill/w_154,h_154,al_c,lg_1,q_80,enc_avif,quality_auto/WhatsApp%20Image%202025-03-29%20at%2015_13_edited.jpg",
    content: "The Gen AI integration in Full Stack course gave me an edge over other candidates. Working on real e-commerce projects during training helped me showcase my skills in interviews.",
    salary: "₹6.0L per annum",
    Place:"Bangalore",
    rating: 5
  },
  {
    name: "Sandeep Reedy",
    role: "BIM Engineer  at Construction Plus",
    course: "BIM Coordinator at Emirates Construction",
    image: "https://static.wixstatic.com/media/1420e2_a635cb02ccbb47238420a8afadf7e0ce~mv2.jpg/v1/fill/w_154,h_154,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/WhatsApp%20Image%202025-03-29%20at%2015_14_edited.jpg",
    content: "As a mechanical engineer, I was struggling to find relevant jobs. The BIM course opened up new opportunities in construction industry. Great mentorship from Jagadesh sir.",
    salary: "₹5.0L per annum",
    Place:"Pune",
    rating: 5
  }
];

const Testimonials = () => {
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
    <section className="relative py-10 bg-gradient-to-b from-gray-50 to-white mt-20 overflow-hidden">
      
      {/* 🎈 Bubble Animation Background */}
      <div className="absolute top-20 left-0 right-0 bottom-64 pointer-events-none overflow-hidden">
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
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Success Stories from Our
            <span className="bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent"> Alumni</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear from our graduates who have successfully transformed their careers with Nettms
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
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-blue-200"
                  />
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-blue-600 font-medium">{testimonial.role}</p>
                    <p className="text-gray-500 text-sm">Graduate: {testimonial.course}</p>
                    <p className="text-gray-500 text-sm">Job Location: {testimonial.Place}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                    <TrendingUp className="w-4 h-4" />
                    {testimonial.salary}
                  </div>
                  <div className="flex items-center gap-2 text-blue-600 text-sm">
                    <Briefcase className="w-4 h-4" />
                    <span>Placed Successfully</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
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
          .bubble:nth-child(7) { width: 130px; height: 130px; left: 5%; animation-duration: 15s; }
          .bubble:nth-child(8) { width: 130px; height: 130px; left: 85%; animation-duration: 20s; }
          .bubble:nth-child(9) { width: 130px; height: 130px; left: 50%; animation-duration: 12s; }
          .bubble:nth-child(10) { width: 130px; height: 130px; left: 70%; animation-duration: 14s; }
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

export default Testimonials;
