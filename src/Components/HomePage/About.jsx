import { useEffect, useRef, useState } from "react";

const milestones = [
  { year: "2012", title: "Founded", desc: "Started with a small team and big vision in Indore." },
  { year: "2016", title: "100+ Projects", desc: "Crossed the milestone of 100 successful completions." },
  { year: "2020", title: "Commercial Expansion", desc: "Expanded into industrial & commercial electrical services." },
  { year: "2024", title: "500+ Happy Clients", desc: "Proudly serving 500+ clients across Indore & beyond." },
];

export default function About() {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="bg-gray-900 py-24 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-yellow-400/5 to-transparent pointer-events-none" />

      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left visual */}
          <div
            ref={ref}
            className={`transition-all duration-1000 ${
              visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-16"
            }`}
          >
            <div className="relative">
              {/* Main visual box */}
              <div className="bg-gray-950 border border-yellow-400/20 rounded-3xl p-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(250,204,21,0.07),transparent_70%)]" />

                {/* Big icon */}
                <div className="flex justify-center mb-8">
                  <div className="relative">
                    <div className="w-40 h-40 rounded-full bg-gradient-to-br from-yellow-400/20 to-yellow-600/10 border-2 border-yellow-400/30 flex items-center justify-center">
                      <svg
                        className="w-20 h-20 text-yellow-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Timeline */}
                <div className="space-y-4">
                  {milestones.map((m, i) => (
                    <div
                      key={m.year}
                      className={`flex gap-4 items-start transition-all duration-700 ${
                        visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
                      }`}
                      style={{ transitionDelay: `${0.3 + i * 0.15}s` }}
                    >
                      <div className="flex flex-col items-center">
                        <div className="w-10 h-10 bg-yellow-400/10 border border-yellow-400/40 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-yellow-400 text-xs font-bold">{m.year.slice(2)}</span>
                        </div>
                        {i < milestones.length - 1 && (
                          <div className="w-px h-6 bg-yellow-400/20 mt-1" />
                        )}
                      </div>
                      <div className="pt-2">
                        <p className="text-white font-bold text-sm">{m.title}</p>
                        <p className="text-gray-500 text-xs mt-0.5">{m.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Float card */}
              <div className="absolute -top-5 -right-5 bg-yellow-400 rounded-2xl p-4 shadow-2xl shadow-yellow-400/40">
                <p className="text-gray-900 text-2xl font-black">12+</p>
                <p className="text-gray-900/80 text-xs font-semibold">Years of Excellence</p>
              </div>
            </div>
          </div>

          {/* Right content */}
          <div
            className={`transition-all duration-1000 delay-200 ${
              visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-16"
            }`}
          >
            <span className="inline-flex items-center gap-2 bg-yellow-400/10 border border-yellow-400/30 rounded-full px-4 py-2 text-yellow-400 text-sm font-medium mb-4">
              About Us
            </span>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-6">
              Trusted Electricians <br />
              <span className="text-yellow-400">Since 2012</span>
            </h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              Perfect Electrical Solutions was born out of a passion for safe, reliable electrical
              work. Based in Indore, we've grown from a two-man team to a certified crew of expert
              electricians trusted by homeowners, businesses, and industries alike.
            </p>
            <p className="text-gray-400 leading-relaxed mb-8">
              We believe every client deserves personalized attention, transparent pricing, and work
              done right the first time. Our technicians are fully licensed, regularly trained on
              latest standards, and equipped with modern tools to handle any electrical challenge.
            </p>

            {/* Values grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { icon: "🎯", title: "Precision Work", desc: "Every detail matters to us" },
                { icon: "🔒", title: "Safety First", desc: "Zero compromise on standards" },
                { icon: "⏱️", title: "On-Time Always", desc: "We respect your schedule" },
                { icon: "💰", title: "Fair Pricing", desc: "No hidden charges, ever" },
              ].map((v) => (
                <div
                  key={v.title}
                  className="bg-gray-950 border border-yellow-400/10 rounded-2xl p-4 hover:border-yellow-400/30 transition-all duration-300 group"
                >
                  <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">
                    {v.icon}
                  </div>
                  <p className="text-white font-bold text-sm">{v.title}</p>
                  <p className="text-gray-500 text-xs mt-1">{v.desc}</p>
                </div>
              ))}
            </div>

            <button
              onClick={() =>
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
              }
              className="inline-flex items-center gap-3 bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold px-8 py-4 rounded-full text-base transition-all duration-300 shadow-xl shadow-yellow-400/30 hover:scale-105"
            >
              Work With Us
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
