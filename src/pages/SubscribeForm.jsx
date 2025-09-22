// SubscribeForm.jsx
import React, { useState } from 'react';

export default function SubscribeForm() {
  const [email, setEmail] = useState('');
  const [showPopup, setShowPopup] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("anjalikorukonda104@gmail.com", email); // replace with real entry ID

    await fetch("https://docs.google.com/spreadsheets/d/1YqmNZZ0rIx9Oa_iiZ0YUkPV8jqzbZpTr2UfmY_yn8R8/edit?gid=0#gid=0", {
      method: "POST",
      mode: "no-cors",
      body: formData,
    });

    setEmail('');
    setShowPopup(true);

    setTimeout(() => setShowPopup(false), 3000); // Auto-hide popup
  };

  return (
    <div className="bg-gray-900 p-6 flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col md:flex-row items-center gap-4 w-full max-w-md"
      >
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="w-full p-3 rounded-md bg-gray-800 text-white placeholder-gray-400 border border-gray-700 focus:outline-none"
        />
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-medium"
        >
          Subscribe
        </button>
      </form>

      {showPopup && (
        <div className="fixed top-10 right-6 bg-green-500 text-white px-6 py-3 rounded-md shadow-lg z-50">
          ✅ Thank you for subscribing!
        </div>
      )}
    </div>
  );
}
