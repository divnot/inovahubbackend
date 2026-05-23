// import React from "react";

// export default function PremiumInternshipPage() {
//   const internships = [
//     {
//       company: "showoff.life",
//       role: "UI/UX Designer Intern",
//       type: "Remote",
//       stipend: "₹20K / Month",
//       icon: "🚀",
//     },
//     {
//       company: "she&soul",
//       role: "Social Media Intern",
//       type: "Hybrid",
//       stipend: "₹15K / Month",
//       icon: "✨",
//     },
//     {
//       company: "innovatech",
//       role: "Frontend Developer",
//       type: "Remote",
//       stipend: "₹25K / Month",
//       icon: "💡",
//     },
//     {
//       company: "selectgroup",
//       role: "Marketing Intern",
//       type: "On Site",
//       stipend: "₹18K / Month",
//       icon: "🏢",
//     },
//   ];

//   return (
//     <div className="bg-white text-gray-900 overflow-hidden">
//       {/* HERO SECTION */}
//       <section className="relative min-h-screen px-6 md:px-20 py-20 bg-gradient-to-br from-blue-50 via-white to-sky-50 flex items-center">
//         {/* GLOW EFFECT */}
//         <div className="absolute top-0 left-0 w-[450px] h-[450px] bg-blue-200 blur-[120px] opacity-30 rounded-full"></div>
//         <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-sky-200 blur-[120px] opacity-30 rounded-full"></div>

//         <div className="relative z-10 grid lg:grid-cols-2 gap-20 items-center w-full">
//           {/* LEFT CONTENT */}
//           <div>
//             <div className="inline-flex items-center mt-5 gap-3 px-5 py-3 rounded-full bg-white border border-blue-100 shadow-lg">
//               <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>

//               <span className="text-sm font-semibold text-blue-600">
//                 Find Premium Internship Opportunities
//               </span>
//             </div>

//             <h1 className="text-6xl md:text-7xl font-black leading-tight mt-8">
//               Build Your
//               <span className="block text-blue-600">
//                 Career Future
//               </span>
//             </h1>

//             <p className="text-lg text-gray-600 mt-8 leading-relaxed max-w-2xl">
//               Explore premium internships from startups and companies.
//               Connect with founders, gain real experience and grow
//               professionally with InovaHub.
//             </p>

//             {/* SEARCH BOX */}
//             <div className="bg-white border border-gray-100 shadow-[0_25px_80px_rgba(0,0,0,0.08)] rounded-[30px] p-4 flex flex-col md:flex-row gap-4 mt-12">
//               <input
//                 type="text"
//                 placeholder="Search internship opportunities..."
//                 className="flex-1 px-6 py-5 rounded-2xl border border-gray-200 outline-none focus:border-blue-500 text-lg"
//               />

//               <button className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-5 rounded-2xl font-semibold transition duration-300 hover:scale-105">
//                 Search
//               </button>
//             </div>

//             {/* PLAYSTORE BUTTON */}
//             <div className="flex flex-wrap gap-5 mt-10">
//               <button className="bg-black hover:bg-gray-900 text-white px-8 py-5 rounded-2xl flex items-center gap-4 shadow-2xl transition duration-300 hover:scale-105">
//                 <div className="text-4xl">▶</div>

//                 <div className="text-left">
//                   <p className="text-sm text-gray-300">
//                     Download on
//                   </p>

//                   <h3 className="text-xl font-bold">
//                     Google Play
//                   </h3>
//                 </div>
//               </button>

//               <button className="bg-white border border-gray-200 hover:border-blue-300 px-8 py-5 rounded-2xl shadow-xl transition duration-300 hover:-translate-y-1">
//                 Explore Companies
//               </button>
//             </div>

//             {/* STATS */}
//             <div className="grid grid-cols-3 gap-5 mt-14">
//               {[
//                 { number: "1K+", label: "Internships" },
//                 { number: "500+", label: "Companies" },
//                 { number: "50K+", label: "Students" },
//               ].map((item, index) => (
//                 <div
//                   key={index}
//                   className="bg-white border border-gray-100 rounded-3xl p-6 shadow-xl"
//                 >
//                   <h2 className="text-4xl font-black text-blue-600">
//                     {item.number}
//                   </h2>

//                   <p className="text-gray-500 mt-2">
//                     {item.label}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* RIGHT SIDE PHONE */}
//           <div className="relative flex justify-center">
//             {/* GLOW */}
//             <div className="absolute inset-0 bg-blue-300 blur-[120px] opacity-30 rounded-full"></div>

//             {/* PHONE */}
//             <div className="relative w-[330px] h-[680px] rounded-[50px] border-[12px] border-black bg-black overflow-hidden shadow-[0_40px_120px_rgba(0,0,0,0.2)] hover:-translate-y-3 transition duration-500">
//               <img
//                 src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
//                 alt="app"
//                 className="w-full h-full object-cover"
//               />

//               <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-6">
//                 <h2 className="text-white text-3xl font-black">
//                   InovaHub
//                 </h2>

//                 <p className="text-gray-300 mt-2">
//                   Internship & Startup Platform
//                 </p>
//               </div>
//             </div>

//             {/* FLOATING CARDS */}
//             <div className="absolute top-10 -left-12 bg-white/90 backdrop-blur-xl border border-white rounded-3xl p-5 shadow-2xl hidden lg:block">
//               <h3 className="text-3xl font-black text-blue-600">
//                 +12K
//               </h3>

//               <p className="text-gray-500 mt-2">
//                 Internship Applications
//               </p>
//             </div>

//             <div className="absolute bottom-20 -right-12 bg-white/90 backdrop-blur-xl border border-white rounded-3xl p-5 shadow-2xl hidden lg:block">
//               <div className="flex items-center gap-4">
//                 <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center text-2xl">
//                   💼
//                 </div>

//                 <div>
//                   <h4 className="font-bold">
//                     Hiring Now
//                   </h4>

//                   <p className="text-gray-500 text-sm">
//                     120+ Companies Active
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* FEATURED INTERNSHIPS */}
//       <section className="py-28 px-6 md:px-20">
//         <div className="text-center">
//           <span className="px-5 py-2 rounded-full bg-blue-50 text-blue-600 font-semibold">
//             Opportunities
//           </span>

//           <h2 className="text-5xl md:text-6xl font-black mt-6">
//             Featured Internships
//           </h2>

//           <p className="text-gray-600 text-lg mt-6 max-w-3xl mx-auto">
//             Discover internships from premium startups and companies
//             connected with the InovaHub ecosystem.
//           </p>
//         </div>

//         {/* INTERNSHIP CARDS */}
//         <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 mt-20">
//           {internships.map((job, index) => (
//             <div
//               key={index}
//               className="group relative bg-white border border-gray-100 rounded-[35px] p-8 shadow-[0_20px_60px_rgba(0,0,0,0.06)] hover:shadow-[0_35px_100px_rgba(37,99,235,0.15)] transition duration-500 hover:-translate-y-4 overflow-hidden"
//             >
//               {/* CARD GLOW */}
//               <div className="absolute top-0 right-0 w-40 h-40 bg-blue-100 rounded-full blur-3xl opacity-40 group-hover:scale-150 transition duration-700"></div>

//               <div className="relative z-10">
//                 {/* TOP */}
//                 <div className="flex items-center justify-between">
//                   <div className="w-20 h-20 rounded-[25px] bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center text-4xl shadow-lg">
//                     {job.icon}
//                   </div>

//                   <span className="bg-green-100 text-green-600 px-4 py-2 rounded-full text-sm font-semibold">
//                     Active
//                   </span>
//                 </div>

//                 {/* CONTENT */}
//                 <div className="mt-10">
//                   <h3 className="text-3xl font-black">
//                     {job.company}
//                   </h3>

//                   <p className="text-blue-600 font-semibold mt-3">
//                     {job.role}
//                   </p>

//                   <div className="space-y-3 mt-6">
//                     <div className="flex items-center gap-3 text-gray-600">
//                       📍 {job.type}
//                     </div>

//                     <div className="flex items-center gap-3 text-gray-600">
//                       💰 {job.stipend}
//                     </div>
//                   </div>

//                   <button className="w-full mt-8 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-semibold transition duration-300 hover:scale-[1.02]">
//                     Apply Internship
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* PLAYSTORE DOWNLOAD SECTION */}
//       <section className="py-28 px-6 md:px-20 bg-gradient-to-b from-white to-blue-50">
//         <div className="max-w-6xl mx-auto bg-gradient-to-r from-blue-600 to-sky-500 rounded-[45px] p-10 md:p-16 shadow-[0_40px_120px_rgba(37,99,235,0.25)] relative overflow-hidden">
//           {/* GLOW */}
//           <div className="absolute top-0 left-0 w-72 h-72 bg-white opacity-10 rounded-full blur-3xl"></div>

//           <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
//             {/* LEFT */}
//             <div>
//               <span className="px-5 py-2 rounded-full bg-white/20 text-white font-semibold backdrop-blur-xl">
//                 Download App
//               </span>

//               <h2 className="text-5xl md:text-6xl font-black text-white mt-8 leading-tight">
//                 Find Internship
//                 <span className="block">
//                   Opportunities Faster
//                 </span>
//               </h2>

//               <p className="text-blue-100 text-lg mt-8 leading-relaxed">
//                 Download InovaHub from Play Store and explore
//                 internships, startup opportunities and networking
//                 experiences directly from your mobile.
//               </p>

//               <button className="mt-10 bg-white text-black hover:bg-gray-100 px-8 py-5 rounded-2xl flex items-center gap-4 shadow-2xl transition duration-300 hover:scale-105">
//                 <div className="text-4xl">▶</div>

//                 <div className="text-left">
//                   <p className="text-sm text-gray-500">
//                     GET IT ON
//                   </p>

//                   <h3 className="text-2xl font-black">
//                     Google Play
//                   </h3>
//                 </div>
//               </button>
//             </div>

//             {/* RIGHT */}
//             <div className="flex justify-center">
//               <div className="relative">
//                 <div className="absolute inset-0 bg-white opacity-20 blur-[100px] rounded-full"></div>

//                 <div className="relative w-[290px] h-[600px] rounded-[45px] border-[10px] border-black bg-black overflow-hidden shadow-[0_40px_120px_rgba(0,0,0,0.25)]">
//                   <img
//                     src="https://images.unsplash.com/photo-1551650975-87deedd944c3"
//                     alt="app-screen"
//                     className="w-full h-full object-cover"
//                   />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }

import React from "react";

export default function PremiumInternshipPage() {
  const internships = [
    {
      company: "showoff.life",
      role: "UI/UX Designer Intern",
      type: "Remote",
      stipend: "₹20K / Month",
      icon: "🚀",
    },
    {
      company: "she&soul",
      role: "Social Media Intern",
      type: "Hybrid",
      stipend: "₹15K / Month",
      icon: "✨",
    },
    {
      company: "innovatech",
      role: "Frontend Developer",
      type: "Remote",
      stipend: "₹25K / Month",
      icon: "💡",
    },
    {
      company: "selectgroup",
      role: "Marketing Intern",
      type: "On Site",
      stipend: "₹18K / Month",
      icon: "🏢",
    },
  ];

  return (
    <div className="overflow-hidden bg-white">

      {/* HERO */}
      <section className="relative px-4 sm:px-8 lg:px-20 py-14 lg:py-20 bg-gradient-to-br from-blue-50 via-white to-sky-50">

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* LEFT */}
          <div>

            <div className="inline-flex px-4 py-2 lg:mt-5 mt-8 rounded-full bg-white shadow">
              <span className="text-blue-600 text-sm  font-semibold">
                Premium Internship Opportunities
              </span>
            </div>

            <h1 className="
              mt-8
              font-black
              leading-tight
              text-4xl
              sm:text-5xl
              md:text-6xl
              lg:text-7xl">

              Build Your

              <span className="block text-blue-600">
                Career Future
              </span>

            </h1>

            <p className="mt-6 text-gray-600 text-base md:text-lg max-w-xl">
              Explore internships from startups and companies.
              Gain experience and grow professionally.
            </p>

            {/* SEARCH */}

            <div className="
            bg-white
            rounded-3xl
            shadow-xl
            p-4
            mt-10
            flex
            flex-col
            sm:flex-row
            gap-4">

              <input
                placeholder="Search internship..."
                className="flex-1 border rounded-2xl p-4 outline-none"
              />

              <button className="
              bg-blue-600
              text-white
              rounded-2xl
              px-8
              py-4
              w-full
              sm:w-auto">

                Search

              </button>

            </div>

            {/* BUTTONS */}

            <div className="
            flex
            flex-col
            sm:flex-row
            gap-4
            mt-8">

              <button className="bg-black text-white px-7 py-4 rounded-2xl w-full sm:w-auto">
                Google Play
              </button>

              <button className="border px-7 py-4 rounded-2xl w-full sm:w-auto">
                Explore Companies
              </button>

            </div>

            {/* STATS */}

            <div className="
            grid
            grid-cols-3
            sm:grid-cols-3
            gap-4
            mt-12">

              {[
                ["1K+", "Internships"],
                ["500+", "Companies"],
                ["50K+", "Students"],
              ].map((item, index) => (

                <div 
                  key={index}
                  className="bg-white p-5 rounded-3xl shadow ">

                  <h2 className="text-3xl font-bold text-blue-600">
                    {item[0]}
                  </h2>

                  <p>{item[1]}</p>

                </div>

              ))}

            </div>

          </div>


          {/* PHONE SECTION */}

          <div className="relative flex justify-center">

            <div className="
            w-[220px]
            sm:w-[260px]
            md:w-[300px]
            lg:w-[330px]

            h-[450px]
            sm:h-[540px]
            md:h-[580px]
            lg:h-[620px]

            rounded-[45px]
            border-[10px]
            bg-black
            overflow-hidden">

              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
                alt=""
                className="w-full h-full object-cover"
              />

              <div className="
              absolute
              bottom-0
              left-0
              right-0
              p-6
              bg-gradient-to-t
              from-black">

                <h2 className="text-white text-2xl font-bold">
                  InovaHub
                </h2>

                <p className="text-gray-300">
                  Internship Platform
                </p>

              </div>

            </div>

            {/* Floating card */}

            <div className="
            hidden
            xl:block
            absolute
            -right-8
            top-16
            bg-white
            rounded-3xl
            p-5
            shadow-xl">

              <h3 className="text-2xl font-bold text-blue-600">
                +12K
              </h3>

              <p>Applications</p>

            </div>

          </div>

        </div>

      </section>


      {/* INTERNSHIPS */}

      <section className="py-16 px-4 sm:px-8 lg:px-20">

        <h2 className="
        text-center
        text-3xl
        md:text-5xl
        font-black">

          Featured Internships

        </h2>

        <div className="
        grid
        sm:grid-cols-2
        lg:grid-cols-3
        xl:grid-cols-4
        gap-6
        mt-14">

          {internships.map((job, index) => (

            <div
              key={index}
              className="
              bg-white
              rounded-3xl
              p-7
              shadow
              hover:-translate-y-2
              transition">

              <div className="text-5xl">{job.icon}</div>

              <h3 className="font-bold text-2xl mt-6">
                {job.company}
              </h3>

              <p className="text-blue-600">{job.role}</p>

              <p className="mt-3">📍 {job.type}</p>

              <p>💰 {job.stipend}</p>

              <button className="
              w-full
              mt-6
              bg-blue-600
              text-white
              py-3
              rounded-xl">

                Apply

              </button>

            </div>

          ))}

        </div>

      </section>



      {/* DOWNLOAD */}

      <section className="px-4 sm:px-8 lg:px-20 pb-20">

        <div className="
        bg-gradient-to-r
        from-blue-600
        to-sky-500
        rounded-[35px]
        p-8
        lg:p-14">

          <div className="
          grid
          lg:grid-cols-2
          gap-10
          items-center">

            <div>

              <h2 className="
              text-white
              text-3xl
              sm:text-4xl
              md:text-5xl
              font-black">

                Find Opportunities Faster

              </h2>

              <p className="text-blue-100 mt-6">
                Download InovaHub app and explore internships.
              </p>

              <button className="
              bg-white
              mt-8
              px-7
              py-4
              rounded-2xl">

                Google Play

              </button>

            </div>


            <div className="flex justify-center">

              <div className="
              w-[220px]
              sm:w-[260px]

              h-[450px]
              sm:h-[520px]

              rounded-[40px]
              overflow-hidden
              border-[8px]
              border-black">

                <img
                  src="https://images.unsplash.com/photo-1551650975-87deedd944c3"
                  className="w-full h-full object-cover"
                  alt=""
                />

              </div>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}