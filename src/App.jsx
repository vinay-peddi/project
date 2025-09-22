import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Hero from './components/Hero';
import Courses from './components/Courses';
import Process from './components/Process';
import Placement from './components/Placement';

import Footer from './components/Footer';
import Navbar from './components/Navbar';
// import Home from './components/Home';
import Testimonial from './components/Testimonial';
import Staff from './components/Staff';
import Home from './components/Home';
import Contact from './components/Contact';
import WorkShop from './pages/WorkShop';
import SubscribeForm from './pages/SubscribeForm';
import ScrollToTop from './components/ScrollToTop';




function App() {
  return (
    <div className="min-h-screen">
      <BrowserRouter>
       <ScrollToTop /> 
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/process" element={<Process />} />
        
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/workshop' element={<WorkShop/>}/>
        <Route path='/stories' element={<Testimonial/>}/>
        <Route path='/staff' element={<Staff/>}/>
      </Routes> 
     
      
      
      </BrowserRouter>
      
      <Footer />
      
      
      </div>
      
    
  );
}

export default App;