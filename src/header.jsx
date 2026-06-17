import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";

function Header(){
    // const [type,settype]=useState(false);

//     function handlenav(){
//         settype(!type);
//     }
//    console.log(type);

    const [type , settype]= useState(false);

    console.log(type);


function handlemal(){
    settype(!type);
}
    return(
        <>
      






        <div className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-blue-100 shadow-sm">

  <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-12 h-20">

    {/* Logo Section */}
    <div className="flex items-center gap-3 cursor-pointer">

      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg">
        <img
          className="w-6 h-6"
          src="https://lh3.googleusercontent.com/geougc/AF1QipOc6NmLnhbN5B7OJwNYX8ZHWZ_Y6TR5yPX680IB=h305-no"
          alt="logo"
        />
      </div>

      <div>
        <h1 className="text-2xl font-black text-gray-900 tracking-wide">
          INOVA<span className="text-blue-500">HUB</span>
        </h1>

        <p className="text-[11px] text-gray-500 font-medium -mt-1">
          Creator & Startup Community
        </p>
      </div>

    </div>

    {/* Desktop Navigation */}
    <div className={`${type ? "flex" : "hidden"} md:flex`}>

      <ul className="flex flex-col md:flex-row items-center absolute md:static top-20 left-0 w-full md:w-auto bg-white md:bg-transparent shadow-xl md:shadow-none border-b md:border-none border-blue-100 md:gap-8 gap-6 py-8 md:py-0 transition-all duration-300">

        <NavLink to="/">
          <li className="text-gray-700 hover:text-blue-500 font-semibold transition duration-300 cursor-pointer">
            Home
          </li>
        </NavLink>

        <NavLink to="/pakges">
          <li className="text-gray-700 hover:text-blue-500 font-semibold transition duration-300 cursor-pointer">
            Services
          </li>
        </NavLink>

        <NavLink to="/project">
          <li className="text-gray-700 hover:text-blue-500 font-semibold transition duration-300 cursor-pointer">
            Internships
          </li>
        </NavLink>

        {/* <NavLink to="/community">
          <li className="text-gray-700 hover:text-blue-500 font-semibold transition duration-300 cursor-pointer">
            Community
          </li>
        </NavLink> */}

        <NavLink to="/gallary">
          <li className="text-gray-700 hover:text-blue-500 font-semibold transition duration-300 cursor-pointer">
            About
          </li>
        </NavLink>
        <NavLink to="/contact">
          <li className="text-gray-700 hover:text-blue-500 font-semibold transition duration-300 cursor-pointer">
            Contact
          </li>
        </NavLink>
        {/* <NavLink to="/admindahsbaord">
          <li className="text-gray-700 hover:text-blue-500 font-semibold transition duration-300 cursor-pointer">
            AdminDashboard
          </li>
        </NavLink> */}


      </ul>
    </div>

    {/* Right Buttons */}
    <div className="flex items-center gap-4">

      {/* Join Button */}
      <button className="hidden md:block bg-gradient-to-r from-blue-500 to-cyan-400 hover:opacity-90 text-white px-6 py-3 rounded-2xl font-bold shadow-lg transition duration-300">
        < a href="/appchat">Join Community
        </a>
        
      </button>

      {/* Mobile Menu Button */}
      <button
        onClick={handlemal}
        className="md:hidden text-2xl text-blue-500 bg-blue-50 border border-blue-100 p-2 rounded-xl"
      >
        <GiHamburgerMenu />
      </button>

    </div>

  </div>
</div>
       
     
       
        
        </>
    )
}

export default Header;