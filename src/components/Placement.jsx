import React from 'react';
import { Building2, Users, TrendingUp, Award, CheckCircle, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const Placement = () => {
  const partners = [
    { name: "Google", logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" },
    { name: "Infosys", logo: "https://tse3.mm.bing.net/th/id/OIP.Pu-NtqnG2cUgr75PdFeYdQHaHa?pid=Api&P=0&h=180" },
    { name: "TCS", logo: "https://tse4.mm.bing.net/th/id/OIP.72JJlyPpiT4cGNTNRiLTPwHaEj?pid=Api&P=0&h=180" },
    { name: "Cognizant", logo: "https://tse4.mm.bing.net/th/id/OIP.u1nDTetfo2hbGi06ELbodgAAAA?pid=Api&P=0&h=180" },
    { name: "Amazon", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" },
    { name: "Deloitte", logo: "https://tse1.mm.bing.net/th/id/OIP.ADLTptKS_1MyFS0TiUWAfgHaBn?pid=Api&P=0&h=180" },
    { name: "Wipro", logo: "https://tse2.mm.bing.net/th/id/OIP.jgfBht292HUGzVnhCas29gHaE8?pid=Api&P=0&h=180" },
    { name: "Accenture", logo: "https://tse2.mm.bing.net/th/id/OIP.hUZyIUCLXVjNGOKBJQcwZwHaEK?pid=Api&P=0&h=180" },
  ];

  const stats = [
    { icon: Users, number: "95%", label: "Placement Success Rate", color: "text-blue-500" },
    { icon: Building2, number: "250+", label: "Hiring Partners", color: "text-green-500" },
    { icon: TrendingUp, number: "₹4.5L", label: "Average Starting Salary", color: "text-orange-500" },
    { icon: Award, number: "1000+", label: "Professionals Placed", color: "text-purple-500" }
  ];

  const benefits = [
    "Resume Building & Optimization",
    "Mock Interview Sessions",
    "Soft Skills Training",
    "Industry Networking Events",
    "Career Counseling",
    "Job Matching Service"
  ];

  return (
    <section className="relative py-20">
      {/* Background Image */}
      <div 
        className="absolute inset-0 -z-10 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: "url('https://www.freepik.com/free-vector/emerald-green-curve-frame-template-vector_31067603.htm#from_element=cross_selling__vector')" 
        }}
      >
        {/* White Overlay for readability */}
        <div className="absolute inset-0 bg-white/80"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Comprehensive
            <span className="bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent"> Placement Support</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-4">
            We don't just train you - we support your career journey every step of the way
          </p>
          <div className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-medium">
            <Star className="w-4 h-4" />
            Placement Support - Not Placement Guarantee
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <IconComponent className={`w-12 h-12 ${stat.color} mx-auto mb-4`} />
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Benefits */}
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-8">What Our Placement Support Includes</h3>
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-4 group">
                  <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-1 group-hover:bg-green-500 transition-colors duration-300">
                    <CheckCircle className="w-4 h-4 text-green-600 group-hover:text-white" />
                  </div>
                  <div>
                    <p className="text-gray-800 font-medium">{benefit}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-orange-50 rounded-2xl border border-blue-100">
              <h4 className="font-bold text-gray-900 mb-3">Lifetime Career Support</h4>
              <p className="text-gray-700 text-sm">
                Our relationship doesn't end after placement. We provide ongoing career guidance, 
                skill updates, and re-placement support throughout your professional journey.
              </p>
            </div>
          </div>

          {/* Right Column - Partners */}
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-8">Our Hiring Partners</h3>
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-center">
                {partners.map((partner, index) => (
                  <div key={index} className="flex justify-center">
                    <img src={partner.logo} alt={partner.name} className="h-12 object-contain" />
                  </div>
                ))}
              </div>

              <div className="text-center">
                <p className="text-gray-600 text-sm mb-4">And 200+ more companies actively hiring our graduates</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-slate-900 to-blue-900 rounded-2xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">Ready to Launch Your Career?</h3>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join our next batch and get comprehensive placement support to land your dream job
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to='./contact'>
                <button className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-300 transform hover:scale-105">
                  Book Free Consultation
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Placement;
