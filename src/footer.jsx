import React from "react";
import { NavLink } from "react-router-dom";


function Footer(){
    return(
        <footer className="relative overflow-hidden bg-gradient-to-br from-white to-blue-50 border-t border-blue-100">

  {/* Background Glow */}
  <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200/40 blur-[120px] rounded-full"></div>
  <div className="absolute bottom-0 right-0 w-80 h-80 bg-cyan-200/40 blur-[120px] rounded-full"></div>

  <div className="relative z-10 px-8 md:px-20 pt-20 pb-10">

    {/* Top Section */}
    <div className="grid lg:grid-cols-4 gap-14 border-b border-blue-100 pb-14">

      {/* Brand */}
      <div>
        <h2 className="text-4xl font-black text-gray-900">
          INOVA<span className="text-blue-500">HUB</span>
        </h2>

        <p className="text-gray-600 mt-6 leading-relaxed">
          A modern professional platform connecting students,
          creators, startups, and professionals through networking,
          internships, creator competitions, booking services,
          and premium communities.
        </p>

        {/* Social Icons */}
        <div className="flex gap-4 mt-8">

          <div className="w-12 h-12 rounded-2xl bg-white shadow-lg border border-blue-100 flex items-center justify-center text-xl cursor-pointer hover:bg-blue-500 hover:text-white transition">
            📸
          </div>

          <div className="w-12 h-12 rounded-2xl bg-white shadow-lg border border-blue-100 flex items-center justify-center text-xl cursor-pointer hover:bg-blue-500 hover:text-white transition">
            💼
          </div>

          <div className="w-12 h-12 rounded-2xl bg-white shadow-lg border border-blue-100 flex items-center justify-center text-xl cursor-pointer hover:bg-blue-500 hover:text-white transition">
            🐦
          </div>

        </div>
      </div>

      {/* Quick Links */}
      <div>
        <h3 className="text-2xl font-bold text-gray-900">
          Quick Links
        </h3>

        <ul className="space-y-4 mt-8 text-gray-600 font-medium">

          <li>
            <NavLink
              to="/"
              className="hover:text-blue-500 transition"
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/about"
              className="hover:text-blue-500 transition"
            >
              Explore Platform
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/about1"
              className="hover:text-blue-500 transition"
            >
              Internship Portal
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/screenpage"
              className="hover:text-blue-500 transition"
            >
              Creator Feed
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/pakges"
              className="hover:text-blue-500 transition"
            >
              Premium Membership
            </NavLink>
          </li>

        </ul>
      </div>

      {/* Services */}
      <div>
        <h3 className="text-2xl font-bold text-gray-900">
          Services
        </h3>

        <ul className="space-y-4 mt-8 text-gray-600 font-medium">

          <li className="hover:text-blue-500 transition cursor-pointer">
            <NavLink to="/project">
             Internship Opportunities

            </NavLink>
           
          </li>

          <li className="hover:text-blue-500 transition cursor-pointer">
            <NavLink to="/screenpage">
              Social Feed & Stories

            </NavLink>
            
          </li>

          <li className="hover:text-blue-500 transition cursor-pointer">
            <NavLink to="/about1">
              Booking Services
            </NavLink>
          
          </li>

          <li className="hover:text-blue-500 transition cursor-pointer">
            <NavLink to="/Creator">
             Creator Competitions

            </NavLink>
            Creator Competitions
          </li>

          <li className="hover:text-blue-500 transition cursor-pointer">
            <NavLink to="/bluetick">
             Blue Tick Subscription
            </NavLink>
           
          </li>

        </ul>
      </div>

      {/* Newsletter */}
      <div>

        <div className="bg-white shadow-2xl border border-blue-100 rounded-[32px] p-8">

          <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-3xl text-white shadow-lg">
            ✨
          </div>

          <h3 className="text-3xl font-black text-gray-900 mt-6">
            Join Community
          </h3>

          <p className="text-gray-600 mt-4 leading-relaxed">
            Stay updated with creator opportunities,
            startup internships, and premium networking.
          </p>

          <input
            type="email"
            placeholder="Enter your email"
            className="w-full mt-6 px-5 py-4 rounded-2xl border border-blue-100 outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button className="w-full mt-5 bg-gradient-to-r from-blue-500 to-cyan-400 text-white py-4 rounded-2xl font-bold shadow-xl hover:opacity-90 transition">
            <NavLink to="https://whatsapp.com/channel/0029VbBn9EXDzgT7sB9f0A47">
             Join Now
            </NavLink>
           
          </button>

        </div>
      </div>
    </div>

    {/* Bottom Footer */}
    <div className="flex flex-col md:flex-row items-center justify-between gap-5 pt-8">

      <p className="text-gray-500 text-center">
        © 2026 InovaHub. All Rights Reserved.
      </p>

      <div className="flex items-center gap-8 text-gray-600 font-medium">

        <NavLink
          to="/orderpage"
          className="hover:text-blue-500 transition"
        >
          Privacy Policy
        </NavLink>

        <NavLink
          to="/terms"
          className="hover:text-blue-500 transition"
        >
          Terms & Conditions
        </NavLink>

        <NavLink
          to="/support"
          className="hover:text-blue-500 transition"
        >
          Support
        </NavLink>

      </div>

    </div>

  </div>
</footer>
    )
}

export default Footer;