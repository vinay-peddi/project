import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ChevronUp, ChevronDown } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white shadow-md py-2">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/">
          <div className="h-16 flex items-center">
            <img
              src="https://res.cloudinary.com/dxux1pu6w/image/upload/v1754302721/nettms_fsscjx.png"
              alt="Nettms logo"
              className="h-full object-contain"
            />
          </div>
        </Link>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-black">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 text-lg font-semibold text-black items-center">
          <Link to="/" className="hover:text-green-600 transition">Home</Link>
          <Link to="/courses" className="hover:text-green-600 transition">Courses</Link>
          <Link to="/process" className="hover:text-green-600 transition">About</Link>
          <Link to="/contact" className="hover:text-green-600 transition">Contact</Link>

          {/* Workshop Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="hover:text-green-600 transition cursor-pointer flex items-center gap-1"
            >
              Workshop
              {isDropdownOpen ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
            </button>

            {isDropdownOpen && (
              <div className="absolute bg-white shadow-lg rounded-md w-64 z-10 mt-2 p-3">
                <Link
                  to="/workshop"
                  onClick={() => setIsDropdownOpen(false)}
                  className="block px-2 py-2 text-gray-800 hover:text-green-600 transition"
                >
                  Full Stack & Gen AI
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Enroll Button - Desktop */}
        <div className="hidden md:block">
          <Link to="/contact">
            <button className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition whitespace-nowrap">
              Enroll Now
            </button>
          </Link>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md mt-2 px-4 py-6 space-y-4 text-base font-medium text-black rounded-b-lg">
          <Link to="/" onClick={() => setIsOpen(false)} className="block hover:text-green-600 transition">Home</Link>
          <Link to="/courses" onClick={() => setIsOpen(false)} className="block hover:text-green-600 transition">Courses</Link>
          <Link to="/process" onClick={() => setIsOpen(false)} className="block hover:text-green-600 transition">About</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)} className="block hover:text-green-600 transition">Contact</Link>

          {/* Mobile Dropdown */}
          <div>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center justify-between w-full hover:text-green-600 transition"
            >
              <span>Workshop</span>
              {isDropdownOpen ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
            </button>

            {isDropdownOpen && (
              <div className="mt-2 ml-4 pl-3 border-l border-gray-200">
                <Link
                  to="/workshop"
                  onClick={() => {
                    setIsDropdownOpen(false);
                    setIsOpen(false);
                  }}
                  className="block py-2 text-sm text-gray-800 hover:text-green-600 transition"
                >
                  Full Stack & Gen AI
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Enroll Button */}
          <Link to="/contact" onClick={() => setIsOpen(false)}>
            <button className="w-full bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition">
              Enroll Now
            </button>
          </Link>
        </div>
      )}
    </nav>
  );
}
