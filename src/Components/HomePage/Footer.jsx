export default function Footer() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-gray-950 border-t border-yellow-400/10">
      {/* Main footer */}
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="bg-yellow-400 rounded-full w-10 h-10 flex items-center justify-center shadow-lg shadow-yellow-400/40">
                <svg className="w-6 h-6 text-gray-900" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <p className="text-white font-extrabold text-lg leading-tight">
                  Perfect <span className="text-yellow-400">Electrical</span>
                </p>
                <p className="text-gray-500 text-xs tracking-widest uppercase">Solutions</p>
              </div>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6 max-w-sm">
              Professional electrical services across Indore since 2012. Licensed, insured, and
              committed to delivering safe, high-quality work every time.
            </p>
            <div className="flex gap-3">
              {[
                { label: "FB", color: "hover:bg-blue-600" },
                { label: "WA", color: "hover:bg-green-600" },
                { label: "IN", color: "hover:bg-blue-700" },
                { label: "YT", color: "hover:bg-red-600" },
              ].map((s) => (
                <button
                  key={s.label}
                  className={`w-9 h-9 bg-gray-800 ${s.color} border border-gray-700 rounded-lg text-gray-400 hover:text-white text-xs font-bold transition-all duration-200 hover:scale-110`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-bold mb-5 text-sm tracking-wider uppercase">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                ["Home", "home"],
                ["Services", "services"],
                ["About Us", "about"],
                ["Why Choose Us", "why-us"],
                ["Testimonials", "testimonials"],
                ["Contact", "contact"],
              ].map(([label, id]) => (
                <li key={label}>
                  <button
                    onClick={() => scrollTo(id)}
                    className="text-gray-500 hover:text-yellow-400 text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <svg
                      className="w-3 h-3 text-yellow-400/0 group-hover:text-yellow-400 transition-all duration-200"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M9 5l7 7-7 7" />
                    </svg>
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-5 text-sm tracking-wider uppercase">
              Services
            </h4>
            <ul className="space-y-3">
              {[
                "Residential Wiring",
                "Commercial Electrical",
                "Industrial Solutions",
                "Panel Upgrades",
                "Lighting Systems",
                "Emergency Repair",
              ].map((s) => (
                <li key={s}>
                  <button
                    onClick={() => scrollTo("services")}
                    className="text-gray-500 hover:text-yellow-400 text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-yellow-400/40 group-hover:bg-yellow-400 rounded-full transition-colors" />
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-600 text-sm">
            © 2024 Perfect Electrical Solutions. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="text-gray-600 text-sm">Serving Indore, Madhya Pradesh</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
