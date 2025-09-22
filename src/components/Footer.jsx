import React from 'react';
import { Phone, Mail, MapPin, Clock, Facebook, Twitter, Instagram, Youtube, ArrowRight, Linkedin } from 'lucide-react';
import SubscribeForm from '../pages/SubscribeForm';


const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-slate-900 to-slate-800 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <img src="https://res.cloudinary.com/dxux1pu6w/image/upload/v1754302721/nettms_fsscjx.png" alt=""  className='w-20 bg-white rounded-xl'/>
            {/* <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-orange-400 bg-clip-text text-transparent">
              NETTMS
            </h3> */}
            <p className="text-gray-300 mb-6 leading-relaxed max-w-lg">
              Transforming careers through comprehensive training in Full Stack Development,Digital Marketing,  Medical Billing/Coding, 
              and BIM. Your success is our mission.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors">
                <Phone className="w-5 h-5 text-blue-400" />
                <span>+91 9963384555</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors">
                <Mail className="w-5 h-5 text-blue-400" />
                <span>info@nettms.com</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors">
                <MapPin className="w-5 h-5 text-blue-400" />
                <span>Vamsee Estates Ameerpet, Hyderabad, Telangana - 500016</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors">
                <Clock className="w-5 h-5 text-blue-400" />
                <span>Mon - Sat: 9:00 AM - 7:00 PM</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
         <div>
  <h4 className="text-xl font-bold mb-6">Quick Links</h4>
  <ul className="space-y-3">
    {[
      { name: 'About Us', path: '/process' },
      { name: 'Our Courses', path: '/courses' },
     
      { name: 'Faculty', path: '/staff' },
      { name: 'Contact Us', path: '/contact' }
    ].map((link, index) => (
      <li key={index}>
        <a 
          href={link.path}  // or use <Link to={link.path}> if using React Router
          className="text-gray-300 hover:text-white transition-colors flex items-center gap-2 group"
        >
          <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
          <span>{link.name}</span>
        </a>
      </li>
    ))}
  </ul>
</div>


          {/* Courses */}
          <div>
            <h4 className="text-xl font-bold mb-6">Our Courses</h4>
            <ul className="space-y-3">
              {[
                'Full Stack Development & GenAI',
                'BIM Program',
                'Medical Billing/coding',
                'Data Analysis',
               
                
              ].map((course, index) => (
                <li key={index}>
                  <a href="/courses" className="text-gray-300 hover:text-white transition-colors flex items-center gap-2 group">
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span>{course}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-12 pt-8 border-t border-gray-700">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h4 className="text-2xl font-bold mb-4">Stay Updated</h4>
              <p className="text-gray-300">Get the latest updates on new courses, placement opportunities, and success stories.</p>
            </div>
            <div>
              
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className="mt-8 pt-8 border-t border-gray-700">
           <div className="flex flex-col md:flex-row justify-between items-center">
    <div className="flex items-center gap-4 mb-4 md:mb-0">
      <span className="text-gray-300">Follow us:</span>
      <div className="flex items-center gap-3">
        {[
          {
            icon: Facebook,
            color: 'hover:bg-blue-600',
            href: 'https://www.facebook.com/people/Nettms-Education/61561244227622/',
          },
          {
            icon: Linkedin,
            color: 'hover:bg-blue-400',
            href: 'https://www.linkedin.com/company/nettms-urban-habitat/', // Replace with actual link
          },
          {
            icon: Instagram,
            color: 'hover:bg-purple-600',
            href: 'https://www.instagram.com/nettms.tech/?igsh=MThkZGRjbWpqbXpucQ%3D%3D&utm_source=qr#',
          },
          {
            icon: Youtube,
            color: 'hover:bg-red-700',
            href: 'https://www.youtube.com/@NettmsEducation/featured', 
          }
        ].map((social, index) => {
          const IconComponent = social.icon;
          return (
            <a
              key={index}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-gray-300 hover:text-white ${social.color} transition-all duration-300 transform hover:scale-110`}
            >
              <IconComponent className="w-5 h-5" />
            </a>
          );
        })}
      </div>
    </div>
  </div>
           
          </div>
        </div>
      {/* </div> */}

      {/* Bottom Bar */}
      <div className="bg-slate-800 border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
            <div>
              <p>&copy; 2024 Nettms Edu-Center For Career Acceleration. All rights reserved.</p>
            </div>
            <div className="flex items-center gap-6 mt-2 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Career Guidance</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;