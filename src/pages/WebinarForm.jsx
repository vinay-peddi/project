import React, { useState } from 'react';

export default function WebinarForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    lookingFor: [],
    education: '',
    location: ''
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === 'checkbox') {
      setFormData((prev) => ({
        ...prev,
        lookingFor: checked
          ? [...prev.lookingFor, value]
          : prev.lookingFor.filter((item) => item !== value),
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Submitted', formData);
  };

  return (
    <div className="min-h-screen bg-purple-50 flex items-center justify-center p-4 ">
      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-8 w-full max-w-xl">
        <h1 className="text-2xl font-bold text-center mb-6 border-b-4 border-purple-600 pb-2 mt-10">
          Full Stack Development + Gen AI Webinar
        </h1>
        <p className="text-center text-gray-600 mb-8">Please fill your details</p>

        <div className="mb-8">
          <label className="block text-gray-700 font-semibold">Name *</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full p-2 border border-gray-300 rounded" />
        </div>

        <div className="mb-8">
          <label className="block text-gray-700 font-semibold">Email Id *</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full p-2 border border-gray-300 rounded" />
        </div>

        <div className="mb-8">
          <label className="block text-gray-700 font-semibold">WhatsApp number *</label>
          <input type="text" name="whatsapp" value={formData.whatsapp} onChange={handleChange} required className="w-full p-2 border border-gray-300 rounded" />
        </div>

        <div className="mb-8">
          <label className="block text-gray-700 font-semibold">Looking for? *</label>
          <div className="flex gap-4 mt-2">
            <label><input type="checkbox" name="lookingFor" value="Job" onChange={handleChange} /> Job</label>
            <label><input type="checkbox" name="lookingFor" value="Skills Improvement" onChange={handleChange} /> Skills Improvement</label>
          </div>
        </div>

        <div className="mb-8 ">
          <label className="block text-gray-700 font-semibold">Education *</label>
          <div className="mt-2">
            <label className="block"><input type="radio" name="education" value="Btech" onChange={handleChange} required /> Btech</label>
            <label className="block"><input type="radio" name="education" value="Degree" onChange={handleChange} required /> Degree</label>
          </div>
        </div>

        <div className="mb-8">
          <label className="block text-gray-700 font-semibold">Location *</label>
          <input type="text" name="location" value={formData.location} onChange={handleChange} required className="w-full p-2 border border-gray-300 rounded" />
        </div>

        <button type="submit" className="w-full bg-purple-600 text-white p-3 rounded font-bold hover:bg-purple-700 transition duration-200">
          Submit
        </button>
      </form>
    </div>
  );
}
