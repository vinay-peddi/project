import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    course: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "https://script.google.com/macros/s/AKfycbyek5Ns0vCLUXR8KrJnXabOWG48rXYI7vuKGuF1Jgr7llw8qL7pj9UN05H1wd3yE8AC/exec",
        {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(formData)
        }
      );

      alert("Form submitted successfully!");
      setFormData({
        fullName: '',
        phone: '',
        email: '',
        course: '',
        message: ''
      });
    } catch (err) {
      alert("Submission failed: " + err.message);
    }
  };

  return (
    <div 
      className="relative pt-24 pb-24 bg-cover bg-center bg-fixed"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80')" }}
    >
      {/* Overlay for better readability */}
      <div className="absolute inset-0 bg-black/50 -z-10"></div>

      <div className="max-w-md mx-auto p-6 bg-white/90 rounded-2xl shadow-xl relative z-10">
        <h2 className="text-2xl font-bold mb-4 text-center text-gray-800">Contact Us</h2>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <input name="fullName" type="text" placeholder="Full Name *" required value={formData.fullName} onChange={handleChange} className="w-full border px-3 py-2 rounded focus:ring-2 focus:ring-green-500" />
          <input name="phone" type="tel" placeholder="Phone *" required value={formData.phone} onChange={handleChange} className="w-full border px-3 py-2 rounded focus:ring-2 focus:ring-green-500" />
          <input name="email" type="email" placeholder="Email *" required value={formData.email} onChange={handleChange} className="w-full border px-3 py-2 rounded focus:ring-2 focus:ring-green-500" />
          <select name="course" required value={formData.course} onChange={handleChange} className="w-full border px-3 py-2 rounded focus:ring-2 focus:ring-green-500">
            <option value="">Select Course</option>
            <option value="Full Stack Development">Full Stack Development & Gen AI</option>
            <option value="Data Analysis">Data Analysis</option>
            <option value="Medical Billing">Medical Billing and Medical Coding</option>
            <option value="BIM">BIM</option>
          </select>
          <textarea name="message" placeholder="Message (optional)" value={formData.message} onChange={handleChange} className="w-full border px-3 py-2 rounded focus:ring-2 focus:ring-green-500" rows="3" />
          <button type="submit" className="w-full bg-green-600 text-white font-semibold py-2 rounded-lg hover:bg-green-700 transition">ENROLL NOW – FREE DEMO</button>
        </form>
      </div>
    </div>
  );
}
