"use client";

import { useState, useEffect, useRef } from "react";
import { Play, Pause, Sparkles, Layers, ArrowRight } from "lucide-react";

interface ReelChapter {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  duration: string;
  image: string;
  videoUrl: string;
}

const REEL_CHAPTERS: ReelChapter[] = [
  {
    id: "reel-1",
    number: "01",
    title: "The Royal Bridal Atelier",
    subtitle:
      "Inside AMNA's private soundproof bridal suites—airbrush luminosity, hand-pinned florals, and couture draping.",
    duration: "0:45",
    image: "/images/bridal-glam.jpg",
    videoUrl:
      "https://assets.mixkit.co/videos/preview/mixkit-woman-applying-makeup-with-a-brush-42879-large.mp4",
  },
  {
    id: "reel-2",
    number: "02",
    title: "24K Gold & Glass-Skin Ritual",
    subtitle:
      "Ultrasonic pore refinement, lymphatic sculpting, and pure 24K gold serum infusion under warm amber light.",
    duration: "0:38",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=85",
    videoUrl:
      "https://assets.mixkit.co/videos/preview/mixkit-woman-having-a-facial-massage-at-a-spa-42876-large.mp4",
  },
  {
    id: "reel-3",
    number: "03",
    title: "Silk Hair & Sanctuary Tour",
    subtitle:
      "Travertine arches, brushed brass mirrors, and dimensional French balayage finished with mirror-gloss keratin.",
    duration: "0:52",
    image:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=85",
    videoUrl:
      "https://assets.mixkit.co/videos/preview/mixkit-hairdresser-drying-a-womans-hair-42882-large.mp4",
  },
];

export function Atelier3DVideo() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [progress, setProgress] = useState(0);
  const [videoFailed, setVideoFailed] = useState<Record<string, boolean>>({});
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activeChapter = REEL_CHAPTERS[activeIndex];

  // Auto-progress cinema reel
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveIndex((idx) => (idx + 1) % REEL_CHAPTERS.length);
          return 0;
        }
        return prev + 1.25;
      });
    }, 100);
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Sync HTML5 video play/pause
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (isPlaying) {
      vid.play().catch(() => {
        // Fallback to animated 3D canvas + Ken Burns frame seamlessly
      });
    } else {
      vid.pause();
    }
  }, [isPlaying, activeIndex]);

  // 3D Volumetric Golden Particle & Orbit Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    const particles = Array.from({ length: 48 }, () => ({
      x: Math.random(),
      y: Math.random(),
      z: Math.random() * 0.9 + 0.1,
      vx: (Math.random() - 0.5) * 0.0005,
      vy: -Math.random() * 0.0007 - 0.0002,
      size: Math.random() * 2.4 + 0.8,
      alpha: Math.random() * 0.65 + 0.2,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * Math.min(window.devicePixelRatio || 1, 2);
      canvas.height = rect.height * Math.min(window.devicePixelRatio || 1, 2);
    };
    resize();
    window.addEventListener("resize", resize);

    let tick = 0;
    const render = () => {
      tick += 0.012;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Subtle orbiting 3D golden halo ring
      ctx.save();
      ctx.translate(w * 0.5, h * 0.5);
      ctx.rotate(Math.sin(tick * 0.5) * 0.08);
      ctx.strokeStyle = "rgba(229, 199, 135, 0.14)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(
        0,
        0,
        w * 0.36,
        h * (0.28 + Math.sin(tick) * 0.03),
        0.15,
        0,
        Math.PI * 2
      );
      ctx.stroke();
      ctx.restore();

      // Depth-sorted 3D bokeh shimmer particles
      for (const p of particles) {
        if (isPlaying) {
          p.x += p.vx * (1 + p.z);
          p.y += p.vy * (1 + p.z);
          if (p.y < -0.05) p.y = 1.05;
          if (p.x < -0.05) p.x = 1.05;
          if (p.x > 1.05) p.x = -0.05;
        }
        const px = p.x * w;
        const py = p.y * h;
        const radius = p.size * (1 + p.z * 1.4);
        const grad = ctx.createRadialGradient(px, py, 0, px, py, radius * 3);
        grad.addColorStop(0, `rgba(229, 199, 135, ${p.alpha})`);
        grad.addColorStop(1, "rgba(200, 162, 98, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, radius * 3, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };
    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [isPlaying]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 10, y: nx * 12 });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <section
      id="atelier-3d"
      className="relative py-24 sm:py-28 bg-[#0E0B0A] text-[#F5EFE6] overflow-hidden border-t border-[#C8A262]/15"
    >
      {/* Ambient Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 h-[540px] w-[760px] rounded-full bg-[#C8A262]/10 blur-[170px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C8A262]/35 bg-[#181310] px-4 py-1.5 text-[11px] uppercase tracking-[0.26em] text-[#E5C787]">
              <Layers className="h-3.5 w-3.5 text-[#C8A262]" />
              <span>AMNA 3D Cinema Experience</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.06]">
              Step Inside Our{" "}
              <span className="italic text-[#E5C787]">3D Premier Atelier</span>
            </h2>
          </div>

          <p className="max-w-md text-sm text-[#B7ABA0] leading-relaxed">
            Move your cursor across the 3D stage to explore depth-layered
            bridal artistry, golden-hour facial rituals, and our flagship suites.
          </p>
        </div>

        {/* 3D Perspective Stage */}
        <div
          className="relative"
          style={{ perspective: "1400px" }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div
            className="relative rounded-3xl border border-[#C8A262]/40 bg-[#14100E] overflow-hidden shadow-[0_35px_90px_rgba(0,0,0,0.8)] transition-transform duration-200 ease-out"
            style={{
              transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              transformStyle: "preserve-3d",
            }}
          >
            {/* Cinema Viewport */}
            <div className="relative aspect-[4/5] sm:aspect-[16/9] min-h-[420px] sm:min-h-[480px] overflow-hidden bg-[#0C0A09]">
              {/* Base Image / Ken Burns 3D Motion Layer */}
              <img
                key={activeChapter.image}
                src={activeChapter.image}
                alt={activeChapter.title}
                className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[8000ms] ease-linear ${
                  isPlaying ? "scale-110" : "scale-100"
                }`}
              />

              {/* Real HTML5 Video Layer (when available) */}
              {!videoFailed[activeChapter.id] && (
                <video
                  ref={videoRef}
                  key={activeChapter.videoUrl}
                  src={activeChapter.videoUrl}
                  poster={activeChapter.image}
                  autoPlay
                  muted
                  loop
                  playsInline
                  onError={() =>
                    setVideoFailed((prev) => ({
                      ...prev,
                      [activeChapter.id]: true,
                    }))
                  }
                  className="absolute inset-0 h-full w-full object-cover opacity-85"
                />
              )}

              {/* 3D Volumetric Particle Canvas Overlay */}
              <canvas
                ref={canvasRef}
                className="pointer-events-none absolute inset-0 h-full w-full"
              />

              {/* Luxury Vignette Gradient */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C0A09] via-[#0C0A09]/35 to-[#0C0A09]/30" />

              {/* Top Floating 3D Depth Badge */}
              <div className="absolute top-4 sm:top-5 left-4 sm:left-5 right-4 sm:right-5 flex items-center justify-between gap-2 sm:gap-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#C8A262]/40 bg-[#0C0A09]/70 backdrop-blur-md px-3 py-1.5 text-[9px] sm:text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.24em] text-[#E5C787]">
                  <span className="h-2 w-2 rounded-full bg-[#E5C787] animate-pulse" />
                  <span>3D Reel · {activeChapter.number}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#C8A262]/45 bg-[#0C0A09]/75 backdrop-blur-md px-3.5 sm:px-4 py-1.5 sm:py-2 text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#F8F4EE] hover:bg-[#C8A262] hover:text-[#0C0A09] transition-all cursor-pointer"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" />
                      <span>Play</span>
                    </>
                  )}
                </button>
              </div>

              {/* Bottom Cinema Caption & CTA */}
              <div className="absolute bottom-5 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-5">
                <div className="max-w-xl space-y-1.5 sm:space-y-2">
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#E5C787]">
                    Chapter {activeChapter.number} · {activeChapter.duration}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-4xl text-[#F8F4EE] leading-tight">
                    {activeChapter.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#D6CCC0] leading-relaxed line-clamp-2 sm:line-clamp-none">
                    {activeChapter.subtitle}
                  </p>
                </div>

                <a
                  href="#booking"
                  className="self-start sm:self-auto shrink-0 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C8A262] to-[#E5C787] px-5 sm:px-6 py-2.5 sm:py-3 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0C0A09] shadow-lg hover:shadow-[0_0_30px_rgba(200,162,98,0.45)] transition-all"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Book Experience</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* Progress Bar */}
              <div className="absolute bottom-0 inset-x-0 h-1 bg-[#2A221B]">
                <div
                  className="h-full bg-gradient-to-r from-[#C8A262] to-[#E5C787] transition-all duration-100"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Chapter Switcher Strip */}
            <div className="grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#C8A262]/15 bg-[#120E0C]">
              {REEL_CHAPTERS.map((chap, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={chap.id}
                    type="button"
                    onClick={() => {
                      setActiveIndex(idx);
                      setProgress(0);
                      setIsPlaying(true);
                    }}
                    className={`p-5 text-left transition-all cursor-pointer ${
                      isActive
                        ? "bg-[#1D1712] border-t-2 sm:border-t-0 sm:border-b-2 border-[#C8A262]"
                        : "hover:bg-[#171310]"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[#C8A262] mb-1">
                      <span>Chapter {chap.number}</span>
                      <span>{chap.duration}</span>
                    </div>
                    <p
                      className={`font-serif text-xl ${
                        isActive ? "text-[#F8F4EE]" : "text-[#AFA396]"
                      }`}
                    >
                      {chap.title}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
