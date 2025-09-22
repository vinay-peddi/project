import React from 'react';
import { Code, Calculator, Heart, TrendingUp, ArrowRight, Clock, Users, Award, Building } from 'lucide-react';
import Footer from './Footer';
import { Link } from 'react-router-dom';

const courses = [
  {
    id: 1,
    title: "Full Stack Development",
    icon: Code,
    description: "Master both frontend and backend development with modern technologies like React, Node.js, MongoDB, and more.",
    features: ["React.JS", "Node.js & Express.JS", "MongoDB & MySQL", "RESTful APIs", "Deployment & DevOps"],
    duration: "6 Months",
    students: "2000+ Enrolled",
    color: "from-green-500 to-teal-600",
    hoverColor: "group-hover:from-blue-600 group-hover:to-teal-700"
  },
  {
   id: 2,
    title: "Data Analysis",
    icon: TrendingUp,
    description: "Learn to analyze data effectively using Excel, SQL, Python, and visualization tools like Power BI and Tableau.",
    features:  ["Excel & Google Sheets","SQL for Data Analysis","Python for Data Analysis","Data Visualization with PowerBI ","Statistical Analysis"
  ],
    duration: "5 Months",
    students: "1200+ Enrolled",
    color: "from-green-500 to-teal-600",
    hoverColor: "group-hover:from-blue-600 group-hover:to-teal-700"
  },
  {
    id: 3,
    title: "Medical Billing / Coding",
    icon: Heart,
    description: "Enter the healthcare industry with expertise in medical coding, billing processes, and insurance claims.",
    features: ["ICD-10 Coding", "Revenue Cycle Management",  "Human Anatomy and Physiology", "CPT Procedures","HIPAA Compliance","Spoken English"],
    duration: "4 Months",
    students: "800+ Enrolled",
    color: "from-green-500 to-teal-600",
    hoverColor: "group-hover:from-blue-600 group-hover:to-teal-700"
  },
  {
    id: 4,
    title: "Building Information Modelling (BIM) Program",
    icon:Building,
    description: "Master the art of Building Information Modeling (BIM) with 3D modeling, project coordination, clash detection, construction simulation, and data analytics.",
    features: ["AutoCAD", "Revit", "NavisWorks", "Construction Planning", "4D/5D Simulation"],
    duration: "5 Months",
    students: "1200+ Enrolled",
    color: "from-green-500 to-teal-600",
    hoverColor: "group-hover:from-blue-600 group-hover:to-teal-700"
  }
];

const Courses = () => {
  return (
    <section className="relative py-20 overflow-hidden">
      
      {/* 🔹 Video Background */}
      <video 
        className="absolute inset-0 w-full h-full object-cover -z-10"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="https://videos.pexels.com/video-files/6142302/6142302-sd_640_360_30fps.mp4" type="video/mp4" />
      </video>

      {/* Overlay for readability */}
      <div className="absolute inset-0  -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 mt-10">
            Choose Your Path to
            <span className="bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent"> Success</span>
          </h2>
          <p className="text-xl text-white max-w-3xl mx-auto">
            Our industry-aligned courses are designed to transform beginners into professionals through hands-on training, 
            real projects, and expert mentorship.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {courses.map((course) => {
            const IconComponent = course.icon;
            return (
              <div key={course.id} className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur-xl -z-10"
                     style={{ background: `linear-gradient(to right, ${course.color.split(' ')[1]}, ${course.color.split(' ')[3]})` }}>
                </div>
                
                <div className="relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 overflow-hidden">
                  {/* Header */}
                  <div className={`bg-gradient-to-r ${course.color} ${course.hoverColor} p-6 text-white transition-all duration-300`}>
                    <div className="flex items-center justify-between mb-4">
                      <IconComponent className="w-12 h-12" />
                      <div className="text-right">
                        <div className="flex items-center text-sm opacity-90 mb-1">
                          <Clock className="w-4 h-4 mr-1" />
                          {course.duration}
                        </div>
                        <div className="flex items-center text-sm opacity-90">
                          <Users className="w-4 h-4 mr-1" />
                          {course.students}
                        </div>
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold">{course.title}</h3>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <p className="text-gray-600 mb-6 leading-relaxed">{course.description}</p>
                    
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                        <Award className="w-5 h-5 mr-2 text-blue-500" />
                        What You'll Master
                      </h4>
                      <div className="grid grid-cols-2 gap-2">
                        {course.features.map((feature, index) => (
                          <div key={index} className="flex items-center text-sm text-gray-600">
                            <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                            {feature}
                          </div>
                        ))}
                      </div>
                    </div>

                    <Link to="/contact"><button className={`w-full bg-gradient-to-r ${course.color} ${course.hoverColor} text-white py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 group/btn`}>
                      Enroll Now
                      <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                    </button></Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <p className="text-white mb-6">Not sure which course is right for you?</p>
         <Link to='/contact'><button className="bg-gradient-to-r from-gray-800 to-gray-900 text-white px-8 py-3 rounded-full font-semibold hover:from-gray-900 hover:to-black transition-all duration-300 transform hover:scale-105">
            Get Free Career Counseling
          </button></Link> 
        </div>
        
      </div>
      
    </section>
  );
};

export default Courses;
