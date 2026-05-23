import React, { useEffect, useState } from "react";

export default function InovaHubPremiumPage() {
  const services = [
    {
      title: "Internship Platform",
      desc: "Apply to premium startup internships and connect with companies.",
      icon: "🎓",
    },
    {
      title: "Creator Social Feed",
      desc: "Upload stories, reels and posts with a modern social experience.",
      icon: "📱",
    },
    {
      title: "Blue Tick Verification",
      desc: "Unlock premium verified creator profiles and exclusive features.",
      icon: "✔️",
    },
    {
      title: "Creator Competitions",
      desc: "Compete through views, votes and engagement rankings.",
      icon: "🏆",
    },
    {
      title: "Booking Services",
      desc: "Book creators, collaborations and startup promotions easily.",
      icon: "📅",
    },
    {
      title: "Premium Community",
      desc: "Connect with creators, founders and startup teams globally.",
      icon: "🌐",
    },
  ];

  const screens = [
    "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c",
    "https://images.unsplash.com/photo-1551650975-87deedd944c3",
    "https://images.unsplash.com/photo-1523475472560-d2df97ec485c",
  ];

  const [active, setActive] = useState(0);

  useEffect(() => {
    const autoSlide = setInterval(() => {
      setActive((prev) => (prev + 1) % services.length);
    }, 3000);

    return () => clearInterval(autoSlide);
  }, []);

  return (
    <div className="bg-white overflow-hidden text-gray-900">
      {/* HERO SECTION */}
      <section className="relative min-h-screen px-6 md:px-20 py-20 flex items-center bg-gradient-to-br from-blue-50 via-white to-sky-50">
        {/* Background Glow */}
        <div className="absolute top-0 left-0 w-[450px] h-[450px] bg-blue-200 blur-[120px] opacity-30 rounded-full"></div>
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-sky-200 blur-[120px] opacity-30 rounded-full"></div>

        <div className="grid lg:grid-cols-2 gap-20 items-center relative z-10 w-full">
          {/* LEFT */}
          <div>
            <div className="inline-flex items-center gap-3 mt-5 px-5 py-3 rounded-full bg-white border border-blue-100 shadow-lg mb-8">
              <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-semibold text-blue-600">
                Future of Students & Creators
              </span>
            </div>

            <h1 className="text-6xl md:text-7xl font-black leading-tight">
              One Platform
              <span className="block text-blue-600">
                Unlimited Growth
              </span>
            </h1>

            <p className="text-lg text-gray-600 mt-8 leading-relaxed max-w-2xl">
              InovaHub combines internships, creator networking,
              social feed, startup collaboration and creator competitions
              into one premium modern ecosystem.
            </p>

            <div className="flex flex-wrap gap-5 mt-10">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl text-lg font-semibold shadow-[0_20px_60px_rgba(37,99,235,0.3)] hover:scale-105 transition duration-300">
                <a href="https://whatsapp.com/channel/0029VbBn9EXDzgT7sB9f0A47">
                 Join Community

                </a>
               
              </button>

              <button className="bg-white border border-gray-200 hover:border-blue-300 px-8 py-4 rounded-2xl text-lg font-semibold shadow-lg hover:-translate-y-1 transition duration-300">
                Explore App
              </button>
            </div>

            {/* STATS */}
            <div className="grid grid-cols-3  gap-5 mt-14">
              {[
                { number: "50K+", label: "Users" },
                { number: "1K+", label: "Internships" },
                { number: "500+", label: "Creators" },
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-white border border-gray-100 rounded-3xl p-6 shadow-xl"
                >
                  <h2 className=" lg:text-4xl md:text-3xl sm:text-2xl font-black text-blue-600">
                    {item.number}
                  </h2>

                  <p className="text-gray-500 mt-2">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT PHONE */}
          <div className="relative flex justify-center">
            <div className="absolute inset-0 bg-blue-300 blur-[120px] opacity-30 rounded-full"></div>

            <div className="relative w-[320px] h-[660px] rounded-[50px] border-[12px] border-black bg-black overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.2)] hover:-translate-y-3 transition duration-500">
              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
                alt="app"
                className="w-full h-full object-cover"
              />

              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-6">
                <h2 className="text-white text-3xl font-bold">
                  InovaHub
                </h2>

                <p className="text-gray-300 mt-2">
                  Internship • Creator • Startup Platform
                </p>
              </div>
            </div>

            {/* FLOATING CARD */}
            <div className="absolute top-12 -left-10 bg-white/90 backdrop-blur-xl border border-white shadow-2xl rounded-3xl p-5 hidden lg:block">
              <h3 className="text-3xl font-black text-blue-600">
                +12K
              </h3>

              <p className="text-gray-500 mt-2 text-sm">
                Internship Applications This Month
              </p>
            </div>

            <div className="absolute bottom-20 -right-10 bg-white/90 backdrop-blur-xl border border-white shadow-2xl rounded-3xl p-5 hidden lg:block">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center text-2xl">
                  🏆
                </div>

                <div>
                  <h4 className="font-bold">
                    Creator Battle
                  </h4>

                  <p className="text-sm text-gray-500">
                    Trending Competition
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SLIDER */}
      <section className="py-28 px-6 md:px-20 bg-white">
        <div className="text-center mb-20">
          <span className="px-5 py-2 bg-blue-50 text-blue-600 rounded-full font-semibold">
            Services
          </span>

          <h2 className="text-5xl md:text-6xl font-black mt-6">
            Explore The
            <span className="text-blue-600"> InovaHub Experience</span>
          </h2>

          <p className="text-gray-600 text-lg mt-6 max-w-3xl mx-auto">
            A complete creator and student ecosystem designed for networking,
            growth, opportunities and engagement.
          </p>
        </div>

        {/* AUTO MOVING CARD */}
        <div className="max-w-6xl mx-auto">
          <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-blue-600 to-sky-500 p-[1px] shadow-[0_40px_100px_rgba(37,99,235,0.2)]">
            <div className="bg-white rounded-[40px] p-10 md:p-16">
              <div className="grid lg:grid-cols-2 gap-14 items-center">
                {/* TEXT */}
                <div>
                  <div className="w-24 h-24 rounded-3xl bg-blue-100 flex items-center justify-center text-5xl shadow-lg">
                    {services[active].icon}
                  </div>

                  <h3 className="text-5xl font-black mt-8">
                    {services[active].title}
                  </h3>

                  <p className="text-gray-600 text-xl mt-6 leading-relaxed">
                    {services[active].desc}
                  </p>

                  <button className="mt-10 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:scale-105 transition duration-300">
                    Explore Service
                  </button>
                </div>

                {/* MOCK UI */}
                <div className="relative flex justify-center">
                  <div className="absolute inset-0 bg-blue-200 blur-[100px] opacity-30 rounded-full"></div>

                  <div className="relative bg-gradient-to-br from-blue-50 to-white border border-blue-100 rounded-[35px] shadow-2xl p-8 w-full max-w-md hover:-translate-y-2 transition duration-500">
                    <div className="flex justify-between items-center mb-8">
                      <h4 className="font-bold text-xl">
                        InovaHub UI
                      </h4>

                      <span className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm">
                        LIVE
                      </span>
                    </div>

                    <div className="space-y-5">
                      <div className="bg-blue-50 rounded-2xl p-5">
                        <h5 className="font-bold text-blue-700">
                          Trending Creator
                        </h5>

                        <p className="text-gray-600 mt-2">
                          120K views in creator competition
                        </p>
                      </div>

                      <div className="bg-gray-50 rounded-2xl p-5">
                        <h5 className="font-bold">
                          Internship Open
                        </h5>

                        <p className="text-gray-600 mt-2">
                          UI/UX Internship at Innovatech
                        </p>
                      </div>

                      <div className="bg-blue-50 rounded-2xl p-5">
                        <h5 className="font-bold text-blue-700">
                          Verified Profile
                        </h5>

                        <p className="text-gray-600 mt-2">
                          Unlock blue tick creator access
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* DOTS */}
              <div className="flex justify-center gap-4 mt-12">
                {services.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActive(index)}
                    className={`transition-all duration-300 ${
                      active === index
                        ? "w-10 h-4 bg-blue-600 rounded-full"
                        : "w-4 h-4 bg-gray-300 rounded-full"
                    }`}
                  ></button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PLAYSTORE SCREENS */}
      <section className="py-28 bg-gradient-to-b from-[#f8fbff] to-white px-6 md:px-20">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-black">
            App Screens
          </h2>

          <p className="text-gray-600 text-lg mt-6 max-w-3xl mx-auto">
            Modern and premium mobile experience designed for creators,
            students and startup communities.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {screens.map((screen, index) => (
            <div
              key={index}
              className="group flex justify-center"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-blue-300 blur-[100px] opacity-20 rounded-full"></div>

                <div className="relative w-[290px] h-[620px] rounded-[45px] border-[12px] border-black bg-black overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.18)] group-hover:-translate-y-4 transition duration-500">
                  <img
                    src={screen}
                    alt="screen"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* DOWNLOAD SECTION */}
        <div className="mt-24">
          <div className="max-w-5xl mx-auto bg-white border border-gray-100 rounded-[40px] shadow-[0_40px_100px_rgba(0,0,0,0.06)] p-10 md:p-14 flex flex-col lg:flex-row items-center gap-10">
            <div className="w-28 h-28 rounded-[30px] bg-blue-100 flex items-center justify-center text-6xl shadow-inner">
              🚀
            </div>

            <div className="flex-1 text-center lg:text-left">
              <h3 className="text-4xl font-black">
                Download InovaHub
              </h3>

              <p className="text-gray-600 text-lg mt-4 max-w-2xl">
                Experience the future of internships, creator networking and
                startup collaboration through one premium application.
              </p>
            </div>

            <button className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-5 rounded-2xl text-lg font-bold shadow-[0_20px_60px_rgba(37,99,235,0.3)] hover:scale-105 transition duration-300">
              Download App
            </button>
          </div>
        </div>
      </section>

    
     
     {/* FEATURED COMPANIES SECTION */}
<section className="py-28 px-6 md:px-20 bg-gradient-to-b from-white to-blue-50 relative overflow-hidden">
  {/* BACKGROUND GLOW */}
  <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-blue-200 opacity-20 blur-[120px] rounded-full"></div>
  <div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-sky-200 opacity-20 blur-[120px] rounded-full"></div>

  {/* HEADING */}
  <div className="text-center relative z-10">
    <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-white border border-blue-100 shadow-lg">
      <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>

      <span className="text-sm font-semibold text-blue-600">
        Trusted Startup Partners
      </span>
    </div>

    <h2 className="text-5xl md:text-6xl font-black mt-8 leading-tight">
      Companies Building
      <span className="block text-blue-600">
        Future With InovaHub
      </span>
    </h2>

    <p className="text-gray-600 text-lg max-w-3xl mx-auto mt-6 leading-relaxed">
      Students, creators and startups collaborate together through
      internships, networking and creator opportunities on InovaHub.
    </p>
  </div>

  {/* COMPANIES GRID */}
  <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 mt-20 relative z-10">
    {[
      {
        name: "showoff.life",
        tag: "Creator Platform",
        icon: "🚀",
      },
      {
        name: "she&soul",
        tag: "Women Community",
        icon: "✨",
      },
      {
        name: "selectgroup",
        tag: "Premium Network",
        icon: "🏢",
      },
      {
        name: "innovatech",
        tag: "Startup Company",
        icon: "💡",
      },
    ].map((company, index) => (
      <div
        key={index}
        className="group relative bg-white/80 backdrop-blur-xl border border-white rounded-[35px] p-8 shadow-[0_25px_80px_rgba(0,0,0,0.06)] hover:shadow-[0_35px_100px_rgba(37,99,235,0.15)] transition duration-500 overflow-hidden hover:-translate-y-4"
      >
        {/* CARD GLOW */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-blue-100 rounded-full blur-3xl opacity-50 group-hover:scale-150 transition duration-700"></div>

        {/* TOP */}
        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <div className="w-20 h-20 rounded-[25px] bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center text-4xl shadow-lg">
              {company.icon}
            </div>

            <div className="bg-green-100 text-green-600 px-4 py-2 rounded-full text-sm font-semibold">
              Partner
            </div>
          </div>

          {/* CONTENT */}
          <div className="mt-10">
            <h3 className="text-3xl font-black tracking-tight">
              {company.name}
            </h3>

            <p className="text-blue-600 font-semibold mt-3">
              {company.tag}
            </p>

            <p className="text-gray-600 leading-relaxed mt-5">
              Collaborating with InovaHub to provide creator growth,
              startup opportunities and premium internship experiences.
            </p>

            {/* BOTTOM */}
            <div className="mt-8 flex items-center justify-between">
              <div className="flex -space-x-3">
                <img
                  src="https://randomuser.me/api/portraits/women/44.jpg"
                  alt=""
                  className="w-10 h-10 rounded-full border-2 border-white"
                />

                <img
                  src="https://randomuser.me/api/portraits/men/32.jpg"
                  alt=""
                  className="w-10 h-10 rounded-full border-2 border-white"
                />

                <img
                  src="https://randomuser.me/api/portraits/women/68.jpg"
                  alt=""
                  className="w-10 h-10 rounded-full border-2 border-white"
                />
              </div>

              <button className="text-blue-600 font-semibold group-hover:translate-x-2 transition duration-300">
                Explore →
              </button>
            </div>
          </div>
        </div>
      </div>
    ))}
  </div>

  {/* BOTTOM EXPERIENCE STRIP */}
  <div className="mt-24 relative z-10">
    <div className="bg-gradient-to-r from-blue-600 to-sky-500 rounded-[40px] p-10 md:p-14 shadow-[0_30px_100px_rgba(37,99,235,0.25)] overflow-hidden relative">
      {/* GLOW */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-white opacity-10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-white opacity-10 rounded-full blur-3xl"></div>

      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">
        <div>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
            Connecting Students,
            <span className="block">
              Creators & Startups
            </span>
          </h2>

          <p className="text-blue-100 text-lg mt-5 max-w-2xl">
            InovaHub creates opportunities where modern creators,
            startups and students grow together professionally.
          </p>
        </div>

        {/* FLOATING STATS */}
        <div className="grid grid-cols-2 gap-5  sm:m-5  ">
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 text-center lg:min-w-[160px]  sm:min-w-[100px]">
            <h3 className="lg:text-4xl text-3xl font-black text-white">
              50K+
            </h3>

            <p className="text-blue-100 mt-2">
              Community Users
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 text-center lg:min-w-[160px]  sm:min-w-[100px]">
            <h3 className="lg:text-4xl text-3xl font-black text-white">
              1K+
            </h3>

            <p className="text-blue-100 mt-2">
              Internship Roles
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
    </div>
  );
}