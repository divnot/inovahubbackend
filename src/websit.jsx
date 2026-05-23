import React, { useState } from "react";

export default function InovaHubCommunity() {
  const [open, setOpen] = useState(null);

  const faqs = [
    "How to create a community?",
    "Can communities be private?",
    "How group chats work?",
    "How verification works?",
  ];

  return (
    <div className="bg-[#f8fcff] overflow-hidden text-slate-900">

      {/* HERO */}
      <section className="relative min-h-screen px-4 sm:px-6 lg:px-20 pt-16 sm:pt-20">

        <div className="absolute top-0 left-0 w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-cyan-200/30 blur-[120px] sm:blur-[160px] rounded-full" />

        <div className="grid lg:grid-cols-2 gap-10 sm:gap-20 items-center">

          {/* LEFT */}
          <div>

            <div className="bg-white inline-flex px-4 mt-4 sm:px-5 py-2 sm:py-3 rounded-full shadow-lg text-sm sm:text-base">
              🚀 120K+ Active Members
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.9] mt-8 sm:mt-10">
              Build
              <span className="block text-blue-600">
                Communities
              </span>
              Grow Together
            </h1>

            <p className="mt-6 sm:mt-8 text-gray-600 max-w-xl text-sm sm:text-base">
              Connect with creators, students, founders and innovators.
            </p>

            <div className="flex gap-4 sm:gap-5 mt-8 sm:mt-10 flex-wrap">

              <button className="bg-blue-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-2xl text-sm sm:text-base">
                Create Community
              </button>

              <button className="bg-white px-6 sm:px-8 py-3 sm:py-4 rounded-2xl shadow-lg text-sm sm:text-base">
                Explore
              </button>

            </div>

          </div>

          {/* RIGHT */}
          <div className="relative h-[450px] sm:h-[550px] lg:h-[650px] flex justify-center items-center">

            <div className="w-[220px] sm:w-[280px] lg:w-[300px] h-[450px] sm:h-[560px] lg:h-[620px] border-[6px] sm:border-[8px] border-black rounded-[40px] sm:rounded-[50px] overflow-hidden rotate-[6deg] sm:rotate-[8deg] shadow-2xl">

              <img
                src="/community.jpg"
                className="w-full h-full object-cover"
              />

            </div>

            <div className="absolute right-2 sm:right-0 top-10 sm:top-20 bg-white shadow-xl rounded-[20px] sm:rounded-[30px] p-4 sm:p-6 text-sm sm:text-base">
              🔥 18K discussions
            </div>

          </div>

        </div>

      </section>

      {/* FEATURES */}
      <section className="py-20 sm:py-32 px-4 sm:px-6 lg:px-20">

        <h2 className="text-center text-3xl sm:text-5xl font-black">
          Why Join Communities
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mt-12 sm:mt-20">

          {[
            "Internships",
            "Networking",
            "Group Projects",
            "Mentorship",
            "Polls",
            "Creator Collaboration",
            "Startup Teams",
            "Verified Groups",
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white/70 backdrop-blur-xl rounded-[30px] sm:rounded-[35px] shadow-xl p-6 sm:p-8 hover:-translate-y-3 transition"
            >
              ✨ {item}
            </div>
          ))}

        </div>

      </section>

      {/* FLOW */}
      <section className="py-20 sm:py-28 bg-blue-50 px-4 sm:px-6">

        <h2 className="text-center text-3xl sm:text-5xl font-black">
          Create Community Journey
        </h2>

        <div className="flex flex-wrap justify-center gap-6 sm:gap-8 mt-12 sm:mt-20">

          {["Create", "Add Details", "Invite", "Discuss", "Grow"].map((i, index) => (
            <div key={index} className="flex items-center gap-4 sm:gap-0">

              <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-white shadow-xl flex justify-center items-center text-sm sm:text-base">
                {i}
              </div>

              {index !== 4 && (
                <div className="hidden md:block w-16 sm:w-20 border-t" />
              )}

            </div>
          ))}

        </div>

      </section>

      {/* CHAT */}
      <section className="py-20 sm:py-32 px-4 sm:px-6 lg:px-20">

        <div className="grid lg:grid-cols-2 gap-10 sm:gap-20 items-center">

          <div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black">
              Collaborate Beyond Conversations
            </h2>

            <p className="mt-6 sm:mt-8 text-gray-500 text-sm sm:text-base">
              Voice rooms, media sharing, startup discussions.
            </p>
          </div>

          <div className="bg-white rounded-[30px] sm:rounded-[40px] shadow-2xl overflow-hidden">

            <div className="bg-blue-600 text-white p-4 sm:p-6 text-sm sm:text-base">
              Startup Founders Group
            </div>

            <div className="p-6 sm:p-8 space-y-4 sm:space-y-5 text-sm sm:text-base">

              <div className="bg-gray-100 rounded-3xl p-4 sm:p-5">
                Need React Intern
              </div>

              <div className="bg-blue-600 text-white rounded-3xl p-4 sm:p-5">
                Hiring UI Designer 🚀
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* COMPANIES */}
      <section className="py-20 sm:py-28 bg-blue-50 px-4 sm:px-6">

        <h2 className="text-center text-3xl sm:text-5xl font-black">
          Featured Hiring Companies
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mt-12 sm:mt-20">

          {["Showoff.life", "She&Soul", "SelectGroup", "Inovatech"].map((i, idx) => (
            <div key={idx} className="bg-white rounded-[25px] sm:rounded-[35px] shadow-xl p-6 sm:p-10">

              <h3 className="font-bold text-base sm:text-lg">{i}</h3>

              <p className="text-gray-500 mt-2 sm:mt-3 text-sm sm:text-base">
                Hiring interns
              </p>

            </div>
          ))}

        </div>

      </section>

      {/* VERIFIED */}
      <section className="py-20 sm:py-24 px-4 sm:px-6">

        <h2 className="text-center text-3xl sm:text-5xl font-black">
          Verified Communities
        </h2>

        <div className="flex flex-wrap justify-center gap-4 sm:gap-8 mt-10 sm:mt-16">

          {["AI Builders", "Startup Leaders", "Creators Club", "Future CEOs"].map((i, idx) => (
            <div key={idx} className="bg-white rounded-full shadow-xl px-6 sm:px-10 py-3 sm:py-5 text-sm sm:text-base">
              ✔ {i}
            </div>
          ))}

        </div>

      </section>

      {/* STATS */}
      <section className="py-20 sm:py-24 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-10 px-4 sm:px-6">

        {[
          ["120K+", "Members"],
          ["18K+", "Internships"],
          ["2M+", "Messages"],
          ["6K+", "Communities"],
        ].map((i, idx) => (
          <div key={idx} className="bg-white rounded-[25px] sm:rounded-[35px] shadow-xl p-6 sm:p-10 text-center">

            <h2 className="text-3xl sm:text-5xl font-black text-blue-600">
              {i[0]}
            </h2>

            <p className="text-sm sm:text-base">{i[1]}</p>

          </div>
        ))}

      </section>

      {/* TESTIMONIAL */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 grid lg:grid-cols-2 gap-6 sm:gap-10">

        <div className="bg-white rounded-[30px] sm:rounded-[40px] p-6 sm:p-10">
          "I found my internship through InovaHub."
        </div>

        <div className="bg-white rounded-[30px] sm:rounded-[40px] p-6 sm:p-10">
          "Our startup team formed here."
        </div>

      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-28 max-w-4xl mx-auto px-4 sm:px-6">

        <h2 className="text-center text-3xl sm:text-5xl font-black">
          FAQ
        </h2>

        <div className="space-y-4 sm:space-y-5 mt-10 sm:mt-20">

          {faqs.map((q, i) => (
            <div key={i} className="bg-white rounded-3xl shadow-lg">

              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full text-left p-5 sm:p-8 text-sm sm:text-base"
              >
                {q}
              </button>

              {open === i && (
                <div className="px-5 sm:px-8 pb-5 sm:pb-8 text-gray-500 text-sm sm:text-base">
                  Answer here
                </div>
              )}

            </div>
          ))}

        </div>

      </section>

      {/* CTA */}
      <section className="py-20 sm:py-32 px-4 sm:px-6">

        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-[30px] sm:rounded-[50px] text-white text-center p-10 sm:p-20">

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black">
            Your Next Opportunity Starts Here
          </h2>

          <button className="bg-white text-blue-600 px-6 sm:px-10 py-3 sm:py-5 rounded-2xl mt-8 sm:mt-10 text-sm sm:text-base">
            <a href="https://whatsapp.com/channel/0029VbBn9EXDzgT7sB9f0A47">
               Join Community

            </a>
          
          </button>

        </div>

      </section>

    </div>
  );
}