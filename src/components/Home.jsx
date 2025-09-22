import React from 'react';
import Hero from './Hero';
import Courses from './Courses';
import Process from './Process';
import Placement from './Placement';
// import Testimonials from './Testimonials';
import Footer from './Footer';
import Testimonial from './Testimonial';
import Staff from './Staff';
import Contact from './Contact';



export default function Home() {
  return (
    <div>
      <Hero />
      <Courses />
      <Process />
      <Staff />
      <Placement />
      <Testimonial />
      {/* <Footer /> */}
      <Contact/>
      
    </div>
  );
}
