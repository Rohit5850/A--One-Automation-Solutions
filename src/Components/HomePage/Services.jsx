import { useEffect, useRef, useState } from "react";

const services = [
  {
    icon: "🖥️",
    title: "PLC Programming",
    description:
      "Developing customized PLC logic for industrial machines and processes.",
    features: ["Siemens PLC", "Delta PLC", "Allen Bradley PLC", "Process Automation"],
    color: "from-yellow-400/20 to-orange-400/10",
    border: "border-yellow-400/30",
  },
  {
    icon: "📊",
    title: "SCADA Development",
    description:
      "Real-time monitoring and control systems for industrial operations.",
    features: ["Process Visualization", "Data Logging", "Alarm Management" , "Remote Monitoring"],
    color: "from-blue-400/20 to-cyan-400/10",
    border: "border-blue-400/30",
  },
  {
    icon: "🖲️",
    title: "HMI Design & Development",
    description:
      "User-friendly operator interfaces for machine and process control.",
    features: ["Touchscreen Design", "Multi-language Support", "Process Visualization", "Operator Control"],
    color: "from-purple-400/20 to-pink-400/10",
    border: "border-purple-400/30",
  },
  {
    icon: "⚡",
    title: "VFD Installation & Commissioning",
    description:
      "Energy-efficient motor control solutions for industrial applications.",
    features: ["Drive Configuration", "Motor Optimization", "Energy Saving", "Speed Control"],
    color: "from-yellow-400/20 to-green-400/10",
    border: "border-yellow-400/30",
  },
  {
    icon: "🔲",
    title: "Control Panel Manufacturing",
    description:
      "Custom-built industrial control panels designed according to project requirements.",
    features: ["MCC Panels", "PCC Panels", "PLC Panels" , "VFD Panels"],
    color: "from-green-400/20 to-teal-400/10",
    border: "border-green-400/30",
  },
  {
    icon: "🛠️",
    title: "Electrical Maintenance & Troubleshooting",
    description:
      "Comprehensive support to ensure uninterrupted industrial operations.",
    features: ["Breakdown Support", "Preventive Maintenance", "System Diagnostics" , "Emergency Services"],
    color: "from-red-400/20 to-orange-400/10",
    border: "border-red-400/30",
  },
];

function ServiceCard({ service, index }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), index * 100);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={ref}
      className={`group relative bg-gray-900 border ${service.border} rounded-3xl p-7 hover:scale-105 transition-all duration-500 cursor-pointer overflow-hidden ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
      style={{ transition: `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s, scale 0.3s ease, box-shadow 0.3s ease` }}
    >
      {/* Glow bg on hover */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl`}
      />

      <div className="relative z-10">
        <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300 inline-block">
          {service.icon}
        </div>
        <h3 className="text-white text-xl font-bold mb-3 group-hover:text-yellow-400 transition-colors duration-300">
          {service.title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-5">{service.description}</p>
        <ul className="space-y-1.5">
          {service.features.map((f) => (
            <li key={f} className="flex items-center gap-2 text-sm text-gray-400">
              <svg
                className="w-4 h-4 text-yellow-400 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              {f}
            </li>
          ))}
        </ul>
      </div>

      {/* Arrow */}
      <div className="absolute bottom-5 right-5 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-0 translate-x-2">
        <div className="bg-yellow-400 rounded-full w-8 h-8 flex items-center justify-center">
          <svg
            className="w-4 h-4 text-gray-900"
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
        </div>
      </div>
    </div>
  );
}

export default function Services() {
  const [titleVisible, setTitleVisible] = useState(false);
  const titleRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setTitleVisible(true);
      },
      { threshold: 0.2 }
    );
    if (titleRef.current) observer.observe(titleRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="bg-gray-950 py-24 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-yellow-400/20 to-transparent" />

      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-700 ${
            titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-flex items-center gap-2 bg-yellow-400/10 border border-yellow-400/30 rounded-full px-4 py-2 text-yellow-400 text-sm font-medium mb-4">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            What We Offer
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Our <span className="text-yellow-400">Automation </span> Services
            
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Complete industrial automation and electrical engineering solutions designed to improve efficiency, safety, and process control.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>

        {/* CTA */}
        <div
          className={`text-center mt-14 transition-all duration-700 delay-500 ${
            titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-gray-400 mb-5">Don't see what you need? We do it all.</p>
          <button
            onClick={() =>
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
            }
            className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold px-8 py-4 rounded-full text-base transition-all duration-300 shadow-xl shadow-yellow-400/30 hover:scale-105"
          >
            Request a Custom Quote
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
    </section>
  );
}
