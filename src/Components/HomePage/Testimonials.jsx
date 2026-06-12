import { useEffect, useRef, useState } from "react";

const testimonials = [
  {
    name: "Rajesh Sharma",
    role: "Homeowner, Indore",
    rating: 5,
    text: "Excellent work on our home rewiring project. The team was professional, clean, and finished on time. No hidden costs — exactly as quoted. Highly recommend!",
    avatar: "RS",
    color: "from-yellow-400 to-orange-400",
  },
  {
    name: "Priya Malhotra",
    role: "Business Owner, Vijay Nagar",
    rating: 5,
    text: "They upgraded our entire office electrical panel in one day with minimal disruption to our business. Fast, skilled, and friendly team. Will use again.",
    avatar: "PM",
    color: "from-blue-400 to-cyan-400",
  },
  {
    name: "Amit Verma",
    role: "Factory Manager, Pithampur",
    rating: 5,
    text: "Perfect Electrical handled our industrial installation flawlessly. Large-scale project, zero errors, and they were always available to answer questions.",
    avatar: "AV",
    color: "from-purple-400 to-pink-400",
  },
  {
    name: "Sunita Joshi",
    role: "Apartment Owner, Scheme 78",
    rating: 5,
    text: "Called them for an emergency at midnight and they arrived within an hour! Fixed the short circuit quickly. So grateful for their 24/7 commitment.",
    avatar: "SJ",
    color: "from-green-400 to-teal-400",
  },
  {
    name: "Vikram Patel",
    role: "Hotel Manager, AB Road",
    rating: 5,
    text: "Installed complete LED lighting system across our hotel. The energy savings have been significant. Professional job from start to finish.",
    avatar: "VP",
    color: "from-red-400 to-orange-400",
  },
  {
    name: "Meena Chouhan",
    role: "Homeowner, Nipania",
    rating: 5,
    text: "Fair pricing, quality materials, and skilled work. They explained everything clearly before starting. My home feels so much safer now.",
    avatar: "MC",
    color: "from-indigo-400 to-blue-400",
  },
];

function StarRating({ rating }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < rating ? "text-yellow-400" : "text-gray-600"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [visible, setVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="bg-gray-900 py-24 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(250,204,21,0.05),transparent_70%)]" />

      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-flex items-center gap-2 bg-yellow-400/10 border border-yellow-400/30 rounded-full px-4 py-2 text-yellow-400 text-sm font-medium mb-4">
            ⭐ Client Reviews
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            What Our <span className="text-yellow-400">Clients</span> Say
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Don't just take our word for it — hear from the hundreds of satisfied clients across Indore.
          </p>
        </div>

        {/* Featured (large) */}
        <div
          className={`mb-8 transition-all duration-700 delay-200 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="bg-gray-950 border border-yellow-400/20 rounded-3xl p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-6 right-6 text-yellow-400/10 text-8xl font-serif leading-none select-none">
              "
            </div>
            <div className="relative">
              <StarRating rating={testimonials[activeIndex].rating} />
              <p className="text-white text-xl md:text-2xl font-medium leading-relaxed mt-4 mb-6 italic">
                "{testimonials[activeIndex].text}"
              </p>
              <div className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonials[activeIndex].color} flex items-center justify-center text-white font-bold text-sm`}
                >
                  {testimonials[activeIndex].avatar}
                </div>
                <div>
                  <p className="text-white font-bold">{testimonials[activeIndex].name}</p>
                  <p className="text-gray-500 text-sm">{testimonials[activeIndex].role}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-5">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`rounded-full transition-all duration-300 ${
                  i === activeIndex
                    ? "w-8 h-2.5 bg-yellow-400"
                    : "w-2.5 h-2.5 bg-gray-600 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Grid of small cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              onClick={() => setActiveIndex(i)}
              className={`bg-gray-950 border rounded-2xl p-5 cursor-pointer transition-all duration-300 hover:-translate-y-1 ${
                i === activeIndex
                  ? "border-yellow-400/50 shadow-lg shadow-yellow-400/10"
                  : "border-gray-800 hover:border-gray-700"
              } ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${0.1 + i * 0.08}s` }}
            >
              <StarRating rating={t.rating} />
              <p className="text-gray-400 text-sm leading-relaxed mt-3 mb-4 line-clamp-3">
                "{t.text}"
              </p>
              <div className="flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-xs font-bold`}
                >
                  {t.avatar}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-gray-600 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Overall rating */}
        <div
          className={`mt-12 text-center transition-all duration-700 delay-500 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="inline-flex items-center gap-6 bg-gray-950 border border-yellow-400/20 rounded-2xl px-8 py-5">
            <div className="text-center">
              <p className="text-yellow-400 text-4xl font-black">4.9</p>
              <StarRating rating={5} />
              <p className="text-gray-500 text-xs mt-1">Average Rating</p>
            </div>
            <div className="w-px h-16 bg-gray-800" />
            <div className="text-center">
              <p className="text-white text-4xl font-black">500+</p>
              <p className="text-gray-500 text-sm">Happy Clients</p>
            </div>
            <div className="w-px h-16 bg-gray-800" />
            <div className="text-center">
              <p className="text-white text-4xl font-black">100%</p>
              <p className="text-gray-500 text-sm">Recommended</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
