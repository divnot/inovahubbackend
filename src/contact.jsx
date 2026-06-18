import React, { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("=== InovaHub Inquiry Captured ===");
    console.log(formData);
    try {
      // 1. Send the data to your Node.js server via a POST request
      const response = await fetch('https://inovahubbackend.vercel.app/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json', // Tells the backend we are sending JSON data
        },
        body: JSON.stringify(formData), // Converts the state object into a string
      });

      // 2. Parse the response from the server
      const data = await response.json();

      if (response.ok) {
        alert(`Success: ${data.message}`);
        // Clear the form after a successful submission
        setFormData({ name: '', email: '', message: '' });
      } else {
        alert(`Server Error: ${data.error || 'Something went wrong'}`);
      }

    } catch (error) {
      console.error('Network Error:', error);
      alert('Could not connect to the backend server. Make sure it is running!');
    }
  };

  return (
    // 1. Matched the subtle soft gradient layout background from your landing page
    <div className="flex min-h-screen items-center mt-16 justify-center bg-gradient-to-b from-[#f4f8fa] to-[#e9f3f8] p-6 text-gray-800">
      
      {/* 2. Changed card to a clean white glassmorphism container */}
      <div className="w-full max-w-md rounded-3xl bg-white/80 p-8 shadow-2xl shadow-blue-100/50 border border-white backdrop-blur-md">
        
        {/* 3. Used your branding's primary deep navy/black color for heading */}
        <h2 className="mb-2 text-3xl font-extrabold tracking-tight text-center text-[#0e1d33]">
          Get in Touch
        </h2>
        <p className="mb-6 text-center text-sm text-gray-500 font-medium">
          Have questions? Drop us a line and let's build together.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name Input */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-1.5 text-gray-600">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              // 4. Input fields styled to match the light UI with smooth focus rings
              className="w-full rounded-xl bg-gray-50 border border-gray-200 p-3.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-[#3b82f6] focus:ring-4 focus:ring-blue-100 transition-all duration-200"
            />
          </div>

          {/* Email Input */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-1.5 text-gray-600">Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="name@example.com"
              className="w-full rounded-xl bg-gray-50 border border-gray-200 p-3.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-[#3b82f6] focus:ring-4 focus:ring-blue-100 transition-all duration-200"
            />
          </div>

          {/* Message Input */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-1.5 text-gray-600">Message</label>
            <textarea
              name="message"
              rows="4"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your project or community inquiry..."
              className="w-full rounded-xl bg-gray-50 border border-gray-200 p-3.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-[#3b82f6] focus:ring-4 focus:ring-blue-100 transition-all duration-200 resize-none"
            />
          </div>

          {/* Submit Button */}
          {/* 5. Replicated your exact "Join Community" button pill gradient layout */}
          <button
            type="submit"
            className="w-full cursor-pointer rounded-full bg-gradient-to-r from-[#3a86ff] to-[#00b4d8] p-3.5 text-white font-bold tracking-wide transition-all duration-300 shadow-md shadow-blue-500/20 hover:opacity-95 active:scale-[0.98]"
          >
            Submit Inquiry
          </button>
        </form>
      </div>
    </div>
  );
}