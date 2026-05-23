
import React from "react";

import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";




export default function Home() {

  const screens = [
    {
      title: "Internship Platform",
      subtitle: "Apply to startups & companies",
      icon: "🎓",
      color: "from-blue-500 to-cyan-400",
    },
    {
      title: "Social Feed + Stories",
      subtitle: "Post updates & creator stories",
      icon: "📱",
      color: "from-cyan-400 to-sky-500",
    },
    {
      title: "Booking Services",
      subtitle: "Book developers & creators",
      icon: "💼",
      color: "from-sky-500 to-blue-500",
    },
    {
      title: "Profile Dashboard",
      subtitle: "Professional creator profile",
      icon: "👤",
      color: "from-blue-400 to-cyan-500",
    },
  ];

   const services = [
    {
      title: "Internship Platform",
      desc: "Students can apply for internships from startup and premium companies.",
      icon: "🎓",
    },
    {
      title: "Social Feed",
      desc: "Post stories, reels and updates like Instagram with creator engagement.",
      icon: "📱",
    },
    {
      title: "Booking Services",
      desc: "Book digital services, creators, promotions and startup support easily.",
      icon: "📅",
    },
    {
      title: "Creator Competition",
      desc: "Healthy creator battles with view, vote and ranking systems.",
      icon: "🏆",
    },
    {
      title: "Premium Community",
      desc: "Connect with founders, creators, startups and students professionally.",
      icon: "🌐",
    },
    {
      title: "Blue Tick Subscription",
      desc: "Get verified profile badge and premium account features.",
      icon: "✔️",
    },
  ];

  const companies = [
    "maxmediapvt",
    "she&soul",
    "BopRealtypvt",
    "ApexGroup",
    "Propshop",
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const slide = setInterval(() => {
      setCurrent((prev) => (prev + 1) % services.length);
    }, 3000);

    return () => clearInterval(slide);
  }, []);

  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % screens.length);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gradient-to-br from-white via-blue-50 to-cyan-50 min-h-screen overflow-hidden text-gray-900">

      {/* Glow Effects */}

       <div className="absolute top-0 left-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-blue-300/20 blur-[140px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-cyan-300/20 blur-[140px] rounded-full"></div>

      {/* HERO */}
      <section className="relative pt-24 sm:pt-32 md:pt-36 px-4 sm:px-8 md:px-20 pb-16 sm:pb-24">
        <div className="grid lg:grid-cols-2 gap-10 sm:gap-16 items-center">

          {/* LEFT */}
          <div>
            <div className="inline-flex items-center gap-3 bg-blue-100 text-blue-700 px-4 sm:px-5 py-2 sm:py-3 rounded-full font-semibold mb-6 sm:mb-8 text-sm sm:text-base">
              ✨ Next Generation Professional Platform
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight">
              Build Your <br />
              Professional <br />
              Future With{" "}
              <span className="text-blue-500">InovaHub</span>
            </h1>

            <p className="text-gray-600 text-base sm:text-lg mt-6 sm:mt-8 leading-relaxed max-w-xl">
              InovaHub is a premium networking platform where students,
              creators, startups, and professionals connect.
            </p>

            <div className="flex flex-wrap gap-4 sm:gap-5 mt-8 sm:mt-10">
              <button className="bg-gradient-to-r from-blue-500 to-cyan-400 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-2xl font-black shadow-2xl hover:scale-105 transition">
                Join Community
              </button>

              <button className="bg-white border border-blue-100 px-6 sm:px-8 py-3 sm:py-4 rounded-2xl font-bold hover:bg-blue-50 transition">
                Explore Platform
              </button>
            </div>

            {/* STATS */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 mt-12 sm:mt-16">
              {[
                ["25K+", "Active Users"],
                ["500+", "Internships"],
                ["1K+", "Creators"],
              ].map(([num, label], i) => (
                <div
                  key={i}
                  className="bg-white/80 backdrop-blur-xl border border-blue-100 shadow-xl rounded-3xl p-5 sm:p-6"
                >
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-blue-500">
                    {num}
                  </h2>
                  <p className="text-gray-500 mt-2 text-sm sm:text-base">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* PHONE SLIDER */}
          <div className="relative flex justify-center items-center h-[450px] sm:h-[550px] md:h-[650px]">

            {screens.map((screen, index) => {
              const position =
                (index - active + screens.length) % screens.length;

              let style =
                position === 0
                  ? "translate-x-0 scale-100 z-30 opacity-100"
                  : position === 1
                  ? "translate-x-20 sm:translate-x-40 scale-90 z-20 opacity-60"
                  : position === screens.length - 1
                  ? "-translate-x-20 sm:-translate-x-40 scale-90 z-20 opacity-60"
                  : "scale-75 opacity-0";

              return (
                <div key={index} className={`absolute transition-all duration-700 ${style}`}>
                  <div className="w-[220px] h-[450px] sm:w-[280px] sm:h-[560px] md:w-[320px] md:h-[620px] bg-black rounded-[40px] sm:rounded-[50px] p-2 sm:p-3 shadow-[0_30px_80px_rgba(59,130,246,0.3)]">

                    <div className="bg-white rounded-[30px] sm:rounded-[40px] h-full overflow-hidden">

                      {/* TOP */}
                      <div className={`h-36 sm:h-44 bg-gradient-to-br ${screen.color} p-4 sm:p-6 text-white`}>
                        <div className="flex justify-between">
                          <h2 className="text-lg sm:text-2xl font-black">InovaHub</h2>
                          <div className="text-2xl sm:text-3xl">{screen.icon}</div>
                        </div>

                        <h3 className="text-xl sm:text-3xl font-black mt-6 sm:mt-10">
                          {screen.title}
                        </h3>

                        <p className="text-xs sm:text-sm text-blue-100 mt-2 sm:mt-3">
                          {screen.subtitle}
                        </p>
                      </div>

                      {/* BODY */}
                      <div className="p-4 sm:p-6 space-y-4">
                        <div className="h-12 sm:h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400" />
                        <div className="h-12 sm:h-16 rounded-2xl bg-blue-100" />
                        <div className="h-12 sm:h-16 rounded-2xl bg-cyan-100" />
                      </div>

                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      {/* <section className="px-4 sm:px-8 md:px-20 py-16 sm:py-24">
        <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-6 sm:gap-8">
          {[
            { icon: "🎓", title: "Internships", desc: "Apply to startups" },
            { icon: "📱", title: "Social Feed", desc: "Post updates" },
            { icon: "💼", title: "Booking", desc: "Hire services" },
            { icon: "💎", title: "Blue Tick", desc: "Premium badge" },
          ].map((item, i) => (
            <div key={i} className="bg-white/80 border border-blue-100 rounded-3xl p-6 sm:p-8 shadow-xl">
              <div className="text-3xl sm:text-4xl">{item.icon}</div>
              <h3 className="text-xl sm:text-2xl font-black mt-4">{item.title}</h3>
              <p className="text-gray-600 mt-3 text-sm sm:text-base">{item.desc}</p>
            </div>
          ))}
        </div>
      </section> */}

      {/* SERVICES SLIDER */}
      <section className="py-16 sm:py-20 px-4 sm:px-8 md:px-16 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="p-6 sm:p-10 rounded-3xl border bg-white">
            <div className="text-4xl sm:text-6xl">{services[current].icon}</div>
            <h3 className="text-2xl sm:text-3xl font-bold text-blue-700 mt-4">
              {services[current].title}
            </h3>
            <p className="text-gray-600 mt-3 sm:mt-4 text-base sm:text-lg">
              {services[current].desc}
            </p>
          </div>
        </div>
      </section>

     


      

      {/* Features */}
      <section className="px-8 md:px-20 py-24">

        <div className="text-center mb-16">

          <p className="text-blue-500 font-bold tracking-[5px]">
            PLATFORM FEATURES
          </p>

          <h2 className="text-5xl font-black mt-6">
            Everything In One Ecosystem
          </h2>

        </div>

        <div className="grid md:grid-cols-4 gap-8">

          {[
            {
              icon: "🎓",
              title: "Internships",
              desc: "Apply to startup & company internships.",
            },
            {
              icon: "📱",
              title: "Social Feed",
              desc: "Post stories & creator updates.",
            },
            {
              icon: "💼",
              title: "Booking",
              desc: "Book professional services instantly.",
            },
            {
              icon: "💎",
              title: "Profile Tick",
              desc: "Premium creator subscriptions.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white/80 backdrop-blur-xl border border-blue-100 rounded-[35px] p-8 shadow-xl hover:-translate-y-2 transition duration-500"
            >

              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-4xl shadow-lg">
                {item.icon}
              </div>

              <h3 className="text-3xl font-black mt-8">
                {item.title}
              </h3>

              <p className="text-gray-600 mt-5 leading-relaxed">
                {item.desc}
              </p>

            </div>
          ))}
        </div>
      </section>

         <div className="bg-white text-gray-800 min-h-screen font-sans">
      {/* HERO SECTION */}
      <section className="w-full px-6 md:px-16 py-16 bg-gradient-to-br from-blue-50 to-white">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* LEFT */}
          <div>
            <div className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-5">
              Future of Student & Creator Networking
            </div>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              Welcome to{" "}
              <span className="text-blue-600">InovaHub</span>
            </h1>

            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              A modern platform where students, creators and startups connect
              together. Apply for internships, create professional profiles,
              post stories, join competitions and build your future.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-blue-600 hover:bg-blue-700 transition text-white px-6 py-3 rounded-xl font-semibold shadow-lg">
                <a href="https://whatsapp.com/channel/0029VbBn9EXDzgT7sB9f0A47">
                Join Community
                </a>
                
              </button>

              <button className="border border-blue-500 text-blue-600 hover:bg-blue-50 transition px-6 py-3 rounded-xl font-semibold">
                <a href="/about">
                Explore Platform

                </a>
                
              </button>
            </div>
          </div>

          {/* RIGHT */}
          <div className="relative">
            <div className="bg-white rounded-3xl shadow-2xl p-6 border border-blue-100">
              <div className="flex justify-between items-center mb-5">
                <h2 className="font-bold text-xl">InovaHub Feed</h2>
                <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">
                  Live
                </span>
              </div>

              <div className="space-y-4">
                <div className="bg-blue-50 rounded-2xl p-4">
                  <h3 className="font-semibold text-blue-700">
                    Internship Open
                  </h3>
                  <p className="text-sm text-gray-600 mt-2">
                    Apply now at Innovatech for UI/UX Internship.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-2xl p-4">
                  <h3 className="font-semibold">
                    Creator Competition
                  </h3>
                  <p className="text-sm text-gray-600 mt-2">
                    Upload content and get votes from community members.
                  </p>
                </div>

                <div className="bg-blue-50 rounded-2xl p-4">
                  <h3 className="font-semibold text-blue-700">
                    Verified Profile
                  </h3>
                  <p className="text-sm text-gray-600 mt-2">
                    Get Blue Tick subscription and build trust professionally.
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-5 bg-blue-600 text-white px-5 py-3 rounded-2xl shadow-xl">
              10K+ Students Connected
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="py-20 px-6 md:px-16">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold mb-4">
            Platform Services
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto">
            InovaHub combines internship opportunities, creator networking,
            social media features and startup collaboration in one modern app.
          </p>
        </div>

        {/* SLIDER */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-blue-50 to-white border border-blue-100 rounded-3xl shadow-xl p-10 text-center transition-all duration-500">
            <div className="text-6xl mb-5">
              {services[current].icon}
            </div>

            <h3 className="text-3xl font-bold mb-4 text-blue-700">
              {services[current].title}
            </h3>

            <p className="text-gray-600 text-lg">
              {services[current].desc}
            </p>
          </div>

          {/* DOTS */}
          <div className="flex justify-center mt-6 gap-3">
            {services.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`w-4 h-4 rounded-full transition ${
                  current === index
                    ? "bg-blue-600"
                    : "bg-gray-300"
                }`}
              ></button>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="py-20 px-6 md:px-16 bg-blue-50">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://lh3.googleusercontent.com/geougc/AF1QipOc6NmLnhbN5B7OJwNYX8ZHWZ_Y6TR5yPX680IB=h305-no"
              alt="community"
              className="rounded-3xl shadow-2xl object-cover h-[450px] w-full"
            />
          </div>

          <div>
            <h2 className="text-4xl font-bold mb-6">
              About InovaHub
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              InovaHub is a professional networking and creator platform
              designed for students, startups and modern creators. Users can
              build profiles, connect with communities, apply for internships,
              post social content and grow professionally.
            </p>

            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              The platform also includes story features like Instagram,
              creator competitions based on views and votes, booking systems
              and startup collaboration opportunities.
            </p>

            <div className="grid grid-cols-2 gap-5 mt-8">
              <div className="bg-white p-5 rounded-2xl shadow">
                <h3 className="text-2xl font-bold text-blue-600">
                  50K+
                </h3>
                <p className="text-gray-600 mt-2">
                  Community Members
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl shadow">
                <h3 className="text-2xl font-bold text-blue-600">
                  1K+
                </h3>
                <p className="text-gray-600 mt-2">
                  Internship Openings
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURE COMPANIES */}
      <section className="py-20 px-6 md:px-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">
            Featured Companies
          </h2>

          <p className="text-gray-600">
            Top startups and brands collaborating with InovaHub
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-6">
          {companies.map((company, index) => (
            <div
              key={index}
              className="bg-white border border-blue-100 shadow-lg rounded-2xl p-8 text-center hover:shadow-2xl transition"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-2xl font-bold">
                {company.charAt(0).toUpperCase()}
              </div>

              <h3 className="font-semibold text-lg">
                {company}
              </h3>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES GRID */}
      <section className="py-20 px-6 md:px-16 bg-gray-50">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold mb-4">
            Why Choose InovaHub?
          </h2>

          <p className="text-gray-600">
            A complete platform for creators, students and startups.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            "Professional User Profiles",
            "Instagram Like Stories",
            "Internship Applications",
            "Premium Networking",
            "Creator Rankings & Votes",
            "Startup Collaborations",
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100"
            >
              <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center text-2xl mb-5">
                💡
              </div>

              <h3 className="text-xl font-semibold mb-3">
                {item}
              </h3>

              <p className="text-gray-600">
                Modern feature built for next generation creators and
                students to grow professionally.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 md:px-16">
        <div className="bg-gradient-to-r from-blue-600 to-blue-500 rounded-3xl p-12 text-center text-white shadow-2xl">
          <h2 className="text-5xl font-bold mb-6">
            Join The Future Community
          </h2>

          <p className="max-w-2xl mx-auto text-lg mb-8 text-blue-100">
            Build your network, apply for internships, grow your creator
            profile and connect with startups using InovaHub.
          </p>

          <button className="bg-white text-blue-600 hover:bg-gray-100 transition px-8 py-4 rounded-2xl font-bold text-lg shadow-lg">
            Get Started Now
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-blue-50 py-10 text-center">
        <h2 className="text-2xl font-bold text-blue-600">
          InovaHub
        </h2>

        <p className="text-gray-600 mt-3">
          Professional networking platform for students, creators and startups.
        </p>

       
      </footer>
    </div>





    </div>
  );
} 

