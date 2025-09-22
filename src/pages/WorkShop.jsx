import React from 'react';
import { ArrowRight, Play, Users, Award, Briefcase, GiftIcon, StarIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FaCode, FaBolt, FaChartLine, FaCheckCircle } from 'react-icons/fa';
import { MdApps, MdRocketLaunch, MdPublic } from 'react-icons/md';
import { GiPayMoney } from 'react-icons/gi';
import WorkShop_Benefits from './WorkShop_Benefits';

const WorkShop = () => {
  const features = [
    {
      icon: <FaCode className="text-white text-2xl" />,
      title: 'Single Language Power',
      description:
        'JavaScript across front-end and back-end - master one language, build everything!',
      iconBg: 'from-yellow-400 to-orange-500',
    },
    {
      icon: <FaBolt className="text-white text-2xl" />,
      title: 'Lighting Performance',
      description:
        'Non-blocking architecture with Node.js delivers unmatched speed and efficiency',
      iconBg: 'from-blue-500 to-blue-700',
    },
    {
      icon: <FaChartLine className="text-white text-2xl" />,
      title: 'Infinite Scalability',
      description:
        'Build applications that grow with your success using modern cloud-ready technologies',
      iconBg: 'from-green-400 to-green-600',
    },
     {
      icon: <MdApps className="text-white text-2xl" />,
      title: "Reusable Components",
      description:
        "React's Component based architecture means faster development and easier maintenance",
      bg: "from-purple-500 to-purple-700",
    },
    {
      icon: <MdRocketLaunch className="text-white text-2xl" />,
      title: "Rapid Development",
      description:
        "Rich ecosystem of tools and libraries accelerates your project timeline",
      bg: "from-pink-500 to-rose-500",
    },
    {
      icon: <MdPublic className="text-white text-2xl" />,
      title: "Open Source Freedom",
      description:
        "Backed by Massive communities free, flexible, and future-proof technology stack",
      bg: "from-blue-400 to-blue-600",
    },
  ];
   const data = [
    {
      icon: <FaChartLine size={30} className="text-yellow-400" />,
      title: "Explosive Industry Demand",
      desc: "Startups to Fortune 500 companies actively seek MERN developers",
      badge: "300% growth",
    },
    {
      icon: <GiPayMoney size={30} className="text-yellow-400" />,
      title: "Premium Salary Packages",
      desc: "Among highes-paid professionals in the Full Stack development field",
      badge: "₹20L+ average",
    },
    {
      icon: <MdRocketLaunch size={30} className="text-yellow-400" />,
      title: "Startup Foundation",
      desc: "Perfect for entrepreneurs and freelancers building Scalable products",
      badge: "10K+ startups",
    },
    {
      icon: <MdPublic size={30} className="text-yellow-400" />,
      title: "Global Opportunities",
      desc: "Remote work opportunities across e-commerce, healthcare, fintech",
      badge: "Worldwide reach",
    },
  ];


  return (
      <div>
    <section
  className="relative min-h-screen flex items-center justify-center overflow-hidden bg-cover bg-center"
  style={{
    backgroundImage: `url('https://www.training.com.au/wp-content/uploads/Full-Stack-Developer-1.jpeg')`, // Change to your image path
  }}
>
  {/* Background Pattern Overlay */}
  <div className="absolute inset-0 bg-black/40"></div> {/* Dark overlay for readability */}

  {/* Floating Elements */}
  <div className="absolute top-20 left-10 w-20 h-20 bg-blue-500/20 rounded-full blur-xl animate-pulse"></div>
  <div className="absolute bottom-32 right-16 w-32 h-32 bg-orange-500/20 rounded-full blur-xl animate-pulse delay-1000"></div>
  <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-purple-500/20 rounded-full blur-xl animate-pulse delay-500"></div>

  <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
    <div className="mb-8 mt-28 inline-flex items-center gap-2 bg-gradient-to-r from-green-600 to-blue-700 backdrop-blur-sm rounded-full px-6 py-3 text-white/90 border border-white/20">
      <GiftIcon className="w-5 h-5 text-orange-400" />
      <span className="text-sm font-medium">FREE WEBINAR ALERT ! </span>
    </div>

    <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
      MERN Full Stack
      <span className="bg-gradient-to-r from-blue-400 to-orange-400 bg-clip-text text-transparent block">
        Development Workshop
      </span>
    </h1>

    <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
      Build Your Career With the Power of
      <strong className="text-white">
        {' '}
        MongoDB, Express.js, React.js and Node.js  .
      </strong>
    </p>

    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
      <a href="https://docs.google.com/forms/d/e/1FAIpQLSdy_odWWNNc04jsqoTkbyHwOtzSsczo8BfMmWMzYPONtKGy8Q/viewform">
        <button className="group bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl flex items-center gap-2">
          Register For Free Now
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </a>
    </div>

    {/* Stats */}
    <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto ">
      <div className="text-center ">
        <div className="flex items-center justify-center mb-2">
          <Users className="w-6 h-6 text-blue-400 mr-2" />
          <span className="text-2xl font-bold text-white">500+ </span>
        </div>
        <p className="text-gray-400">Already Registered</p>
      </div>
      <div className="text-center">
        <div className="flex items-center justify-center mb-2">
          <StarIcon className="w-6 h-6 text-orange-400 mr-2" />
          <span className="text-2xl font-bold text-white">4.9/5</span>
        </div>
        <p className="text-gray-400">Rating</p>
      </div>
    
    </div>
  </div>
</section>

    <div className=' mt-10 mb-10 '>
      <h1 className="text-4xl md:text-3xl font-bold text-black mb-6  leading-tight text-center">Explosive Salary Growth  <span className="bg-gradient-to-r from-blue-400 to-orange-400 bg-clip-text text-transparent ">
          After MERN Mastery
          </span>
</h1>
    </div>
     <div className="flex flex-col lg:flex-row justify-center items-start gap-8 p-8 bg-white">
      {/* India Salary Range */}
      <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-xl shadow-md p-6 w-full lg:w-1/2">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-gray-800">
          <span className="text-green-600 text-3xl">💲</span> India Salary Range
        </h2>

        <div className="space-y-4">
          <div className="bg-white p-4 rounded-lg shadow flex justify-between items-center">
            <p>Junior MERN Stack Developer</p>
            <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm">
              ₹3.5 LPA – ₹6 LPA
            </span>
          </div>

          <div className="bg-white p-4 rounded-lg shadow flex justify-between items-center">
            <p>Mid-Level Developer</p>
            <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm">
              ₹6 LPA – ₹10 LPA
            </span>
          </div>

          <div className="bg-white p-4 rounded-lg shadow flex justify-between items-center">
            <p>Senior Full Stack Developer</p>
            <span className="bg-purple-500 text-white px-3 py-1 rounded-full text-sm">
              ₹10 LPA – ₹20+ LPA
            </span>
          </div>

          <div className="bg-white p-4 rounded-lg shadow flex justify-between items-center">
            <p>Freelancer Projects</p>
            <span className="bg-orange-400 text-white px-3 py-1 rounded-full text-sm">
              ₹25,000+ per project
            </span>
          </div>
        </div>
      </div>

      {/* International Markets */}
      <div className="bg-blue-900 text-white rounded-xl shadow-md p-6 w-full h-90 lg:w-1/2 ">
        <h2 className="text-xl font-bold mb-2 flex items-center gap-2 ">
          🌐 International Markets
        </h2>
        <p className="text-yellow-400 text-3xl font-bold mb-1 ml-10">$80K – $140K</p>
        <p className="text-sm mb-6 ml-10">per year in USA, UK, Canada</p>

        <div className="flex gap-4 mb-6 ">
          <div className="bg-blue-800 rounded-md px-6 py-2 text-center">
            <p className="font-bold">US</p>
            <p className="text-sm">USA</p>
          </div>
          <div className="bg-blue-800 rounded-md px-6 py-2 text-center">
            <p className="font-bold">GB</p>
            <p className="text-sm">UK</p>
          </div>
          <div className="bg-blue-800 rounded-md px-6 py-2 text-center">
            <p className="font-bold">CA</p>
            <p className="text-sm">Canada</p>
          </div>
        </div>

        <a href='https://docs.google.com/forms/d/e/1FAIpQLSdy_odWWNNc04jsqoTkbyHwOtzSsczo8BfMmWMzYPONtKGy8Q/viewform'><button className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-2 rounded-full font-semibold pt-30 mb-10 mt-10 ">
          👉 Register for Free Now 👈
        </button></a>
      </div>
    </div>

    <section className="py-16 px-4 bg-gray-50 text-center">
      <h2 className="text-4xl font-extrabold mb-2">
        🌈 <span className="text-purple-600">Why MERN</span>{' '}
        <span className="text-rose-500">Stack Dominates</span>
      </h2>
      <p className="text-gray-600 mb-12 max-w-xl mx-auto">
        Discover the powerful advantages that make MERN the #1 choice for modern web development
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow p-6 text-left flex flex-col justify-between"
          >
            <div
              className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.iconBg} flex items-center justify-center mb-4`}
            >
              {feature.icon}
            </div>
            <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-600 mb-4">{feature.description}</p>
            <div className="flex items-center text-green-500 font-semibold text-sm">
              <FaCheckCircle className="mr-2" />
              Proven Advantage
            </div>
          </div>
        ))}
      </div>
    </section>

     <div className="bg-gradient-to-br from-purple-800 to-pink-700 text-white py-6 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-yellow-400 flex items-center justify-center gap-2 mb-4">
          {/* <FaChartLine className="inline" /> */}
          Future-Proof Your Career
        </h2>
        <p className="text-lg md:text-xl mb-10">
          MERN Stack isn't just trending today – it's the foundation of
          tomorrow's digital world
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {data.map((item, index) => (
            <div
              key={index}
              className="bg-purple-600 p-6 rounded-xl shadow-md border border-purple-300"
            >
              <div className="mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold mb-2 text-white">
                {item.title}
              </h3>
              <p className="text-sm text-gray-200 mb-4">{item.desc}</p>
              {item.badge && (
                <span className="inline-block bg-yellow-400 text-black font-semibold px-4 py-1 rounded-full">
                  {item.badge}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
       
        
        
       <div className='flex justify-center'>
      <a href='https://docs.google.com/forms/d/e/1FAIpQLSdy_odWWNNc04jsqoTkbyHwOtzSsczo8BfMmWMzYPONtKGy8Q/viewform'><button className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-2 rounded-full font-semibold pt-30 mb-10 mt-20 hover:from-purple-600 hover:to-indigo-600 transition-colors duration-300 ">
          👉 Register for Free Now 👈
        </button> </a>    
    </div>
     </div>
     <WorkShop_Benefits />

        </div>
       
     
   

    
  );
};

export default WorkShop;