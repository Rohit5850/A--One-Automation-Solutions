import { useEffect, useRef, useState } from "react";

const quickLinks = [
  "Control Panels",
  "PLC Programming",
  "VFD Solutions",
  "HMI Systems",
  "View Projects",
];

export default function HeroSection() {
  const [visible, setVisible] = useState(false);
  const canvasRef = useRef(null);
  const animRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  /* animated circular-grid canvas */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W, H, frame = 0;

    const resize = () => {
      W = canvas.width  = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const DOTS = Array.from({ length: 28 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.5 + 0.8,
      speed: Math.random() * 0.0004 + 0.0001,
      phase: Math.random() * Math.PI * 2,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      /* large concentric arcs (circle grid on the left) */
      const cx = W * 0.28, cy = H * 0.52;
      [220, 360, 500, 640].forEach((r, i) => {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(99,179,237,${0.06 - i * 0.012})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      /* horizontal line */
      ctx.beginPath();
      ctx.moveTo(0, H * 0.52);
      ctx.lineTo(W * 0.72, H * 0.52);
      ctx.strokeStyle = "rgba(99,179,237,0.07)";
      ctx.lineWidth = 1;
      ctx.stroke();

      /* vertical line through cx */
      ctx.beginPath();
      ctx.moveTo(cx, 0);
      ctx.lineTo(cx, H);
      ctx.strokeStyle = "rgba(99,179,237,0.05)";
      ctx.stroke();

      /* glowing dots */
      DOTS.forEach((d) => {
        const px = d.x * W;
        const py = d.y * H + Math.sin(frame * d.speed * 60 + d.phase) * 6;
        ctx.beginPath();
        ctx.arc(px, py, d.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(147,210,255,0.75)";
        ctx.fill();
      });

      /* diagonal accent line top-right */
      const grad = ctx.createLinearGradient(W * 0.55, H * 0.1, W, H * 0.4);
      grad.addColorStop(0, "rgba(99,179,237,0)");
      grad.addColorStop(0.5, "rgba(99,179,237,0.16)");
      grad.addColorStop(1, "rgba(99,179,237,0)");
      ctx.beginPath();
      ctx.moveTo(W * 0.55, H * 0.1);
      ctx.lineTo(W * 0.82, H * 0.55);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      frame++;
      animRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ background: "linear-gradient(135deg,#0a1628 0%,#0d1f3c 40%,#0a1628 100%)" }}
    >
      {/* Canvas background animation */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 0 }}
      />

      {/* Top-right radial glow */}
      <div
        className="absolute top-0 right-0 w-3/5 h-3/4 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 80% 20%,rgba(30,80,160,0.35) 0%,transparent 65%)",
          zIndex: 0,
        }}
      />

      {/* Main content */}
      <div className="relative z-10 max-w-[1600px] mx-auto w-full px-5 sm:px-8 lg:px-14 pt-28 pb-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">

          {/* LEFT */}
          <div
            className={`transition-all duration-1000 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-7"
              style={{ border: "1px solid rgba(99,179,237,0.35)", background: "rgba(99,179,237,0.06)" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              <span className="text-blue-300 text-xs font-medium tracking-wide">
                Trusted Industrial Automation Partner
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-black leading-tight mb-5">
              <span
                className="block text-white"
                style={{ fontSize: "clamp(2.2rem,4.5vw,3.5rem)" }}
              >
                Smart Industrial 
              </span>
              <span
                className="block text-blue-400"
                style={{ fontSize: "clamp(2.2rem,4.5vw,3.5rem)" }}
              >
                Automation Solutions
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-slate-400 text-base leading-relaxed max-w-md mb-9">
              A-One Automation Solutions specializes in PLC Programming, SCADA Development, HMI Design, VFD Commissioning, Control Panel Manufacturing, and Industrial Electrical Solutions. We help industries improve productivity, efficiency, and process reliability through advanced automation technologies.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-3">
              <a
                href="tel:+910000000000"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-2.5 rounded-md text-sm transition-all duration-200 hover:scale-105 shadow-lg shadow-blue-700/40"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62 10.79a15.45 15.45 0 006.59 6.59l2.2-2.2a1 1 0 011.11-.27 11.36 11.36 0 003.56.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.36 11.36 0 00.57 3.57 1 1 0 01-.26 1.1z" />
                </svg>
                Get Free Consultation
              </a>

              <a
                href="https://wa.me/910000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-semibold px-6 py-2.5 rounded-md text-sm transition-all duration-200 hover:scale-105 shadow-lg shadow-green-700/40"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp
              </a>

              <button
                onClick={() =>
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
                }
                className="inline-flex items-center gap-2 text-slate-300 hover:text-white font-semibold px-6 py-2.5 rounded-md text-sm transition-all duration-200 hover:scale-105"
                style={{
                  border: "1px solid rgba(148,163,184,0.3)",
                  background: "rgba(255,255,255,0.04)",
                }}
              >
                Get Quote
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* RIGHT — image card */}
          <div
            className={`transition-all duration-1000 delay-300 ${
              visible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-95"
            }`}
          >
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{
                border: "1px solid rgba(99,179,237,0.2)",
                boxShadow: "0 25px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(99,179,237,0.08)",
              }}
            >
              {/* Top shimmer border */}
              <div
                className="absolute top-0 left-0 right-0 h-px z-10"
                style={{
                  background: "linear-gradient(90deg,transparent 10%,rgba(99,179,237,0.6) 50%,transparent 90%)",
                }}
              />
              <img
                src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=900&q=80&fit=crop"
                alt="Industrial electricians working on control panel"
                className="w-full object-cover block"
                style={{ height: "clamp(240px,32vw,410px)" }}
              />
              {/* Bottom fade */}
              <div
                className="absolute bottom-0 left-0 right-0 h-14 z-10"
                style={{ background: "linear-gradient(to top,rgba(10,22,40,0.65),transparent)" }}
              />
            </div>
          </div>
        </div>

        {/* Quick-link pills */}
        <div
          className={`mt-14 transition-all duration-1000 delay-600 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="flex justify-center mb-3">
            <div className="flex items-center gap-2">
              <div className="w-14 h-px bg-slate-700" />
              <div className="w-1.5 h-1.5 rounded-full bg-blue-400/70 animate-pulse" />
              <div className="w-14 h-px bg-slate-700" />
            </div>
          </div>
          <p className="text-center text-slate-500 text-xs tracking-widest mb-4 uppercase">
            Looking for specific solutions?
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {quickLinks.map((label) => (
              <button
                key={label}
                onClick={() =>
                  document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })
                }
                className="px-5 py-2 rounded-md text-sm font-medium text-slate-300 hover:text-white transition-all duration-200 hover:scale-105 hover:border-blue-400/50"
                style={{
                  border: "1px solid rgba(100,120,160,0.32)",
                  background: "rgba(255,255,255,0.03)",
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom fade to next section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none"
        style={{ background: "linear-gradient(to bottom,transparent,rgba(10,22,40,0.5))" }}
      />
    </section>
  );
}