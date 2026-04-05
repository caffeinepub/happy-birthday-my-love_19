import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Music,
  Pause,
  Play,
  Sparkles,
  Star,
} from "lucide-react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────

interface FloatingHeart {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
}

interface Sparkle {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
}

interface ConfettiPiece {
  id: number;
  x: number;
  color: string;
  size: number;
  duration: number;
  delay: number;
  shape: "circle" | "square" | "star";
}

// ─── Data ────────────────────────────────────────────────────────────────────

const MEMORIES = [
  {
    id: 1,
    caption: "Our first adventure together",
    gradient: "from-rose-200 via-pink-100 to-blush",
    rotation: -5,
    photo:
      "/assets/snapchat-827294549-019d59cd-c0b6-777e-9fe9-e12723a10fe6.jpg",
  },
  {
    id: 2,
    caption: "Laughing until we cried",
    gradient: "from-purple-200 via-lavender to-pink-100",
    rotation: 3,
    photo:
      "/assets/snapchat-2008867108-019d59cd-c1e5-7138-8f56-26381b70b4d6.jpg",
  },
  {
    id: 3,
    caption: "That perfect summer evening",
    gradient: "from-amber-100 via-yellow-50 to-rose-100",
    rotation: -3,
    photo:
      "/assets/snapchat-1286889536-019d59cd-c519-71bb-8605-b312034b7804.jpg",
  },
  {
    id: 4,
    caption: "Dancing in the kitchen",
    gradient: "from-pink-200 via-rose-100 to-fuchsia-100",
    rotation: 6,
    photo: "/assets/snapchat-31954059-019d59cd-c5de-76ac-91ed-ccffe5f8841d.jpg",
  },
  {
    id: 5,
    caption: "When time stood still",
    gradient: "from-indigo-100 via-purple-100 to-pink-100",
    rotation: -4,
    photo: "/assets/snapchat-67491016-019d59cd-ced3-7176-bfc9-4bea0c38a48b.jpg",
  },
  {
    id: 6,
    caption: "Every moment with you",
    gradient: "from-rose-200 via-pink-100 to-blush",
    rotation: 2,
    photo:
      "/assets/snapchat-650727823-019d59cd-ceee-7710-a6c1-3b8e7ef67201.jpg",
  },
  {
    id: 7,
    caption: "My favourite smile",
    gradient: "from-purple-200 via-lavender to-pink-100",
    rotation: -2,
    photo:
      "/assets/snapchat-1863634055-019d59cd-d25d-71db-b540-c60ca4d1a6fa.jpg",
  },
  {
    id: 8,
    caption: "Us, forever",
    gradient: "from-amber-100 via-yellow-50 to-rose-100",
    rotation: 4,
    photo: "/assets/img20240718175414-019d59ce-123b-747c-adc2-5315a88f8030.jpg",
  },
];

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Our Story", href: "#memories" },
  { label: "Memories", href: "#memories" },
  { label: "Celebration", href: "#celebration" },
  { label: "Love Note", href: "#love-note" },
];

// ─── Helper Components ───────────────────────────────────────────────────────

function FloatingHeartsLayer() {
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);

  useEffect(() => {
    const colors = ["#E88AA8", "#F3B4C6", "#C9A35A", "#D4B8E0", "#F7C5D0"];
    const generated: FloatingHeart[] = Array.from({ length: 18 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 12 + Math.random() * 20,
      duration: 3 + Math.random() * 4,
      delay: Math.random() * 4,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));
    setHearts(generated);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0" aria-hidden="true">
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          className="absolute"
          style={{ left: `${h.x}%`, top: `${h.y}%` }}
          animate={{
            y: [0, -30, 0],
            rotate: [-5, 5, -5],
            scale: [1, 1.1, 1],
            opacity: [0.6, 0.9, 0.6],
          }}
          transition={{
            duration: h.duration,
            delay: h.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <Heart
            style={{
              color: h.color,
              fill: h.color,
              width: h.size,
              height: h.size,
            }}
          />
        </motion.div>
      ))}
    </div>
  );
}

function SparkleField() {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);

  useEffect(() => {
    const generated: Sparkle[] = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 4 + Math.random() * 8,
      delay: Math.random() * 3,
    }));
    setSparkles(generated);
  }, []);

  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {sparkles.map((s) => (
        <motion.div
          key={s.id}
          className="absolute text-yellow-300"
          style={{ left: `${s.x}%`, top: `${s.y}%` }}
          animate={{ opacity: [0.1, 1, 0.1], scale: [0.5, 1.3, 0.5] }}
          transition={{
            duration: 2 + Math.random() * 2,
            delay: s.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <Sparkles style={{ width: s.size, height: s.size }} />
        </motion.div>
      ))}
    </div>
  );
}

function ConfettiLayer() {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    const colors = [
      "#E88AA8",
      "#C9A35A",
      "#B9A0C9",
      "#F3B4C6",
      "#9B7DB6",
      "#F5D696",
    ];
    const shapes: Array<"circle" | "square" | "star"> = [
      "circle",
      "square",
      "star",
    ];
    const generated: ConfettiPiece[] = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: 5 + Math.random() * 8,
      duration: 8 + Math.random() * 10,
      delay: Math.random() * 8,
      shape: shapes[Math.floor(Math.random() * shapes.length)],
    }));
    setPieces(generated);
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          className="absolute"
          style={{
            left: `${p.x}%`,
            top: "-20px",
            width: p.size,
            height: p.size,
            background: p.color,
            borderRadius:
              p.shape === "circle" ? "50%" : p.shape === "square" ? "2px" : "0",
            clipPath:
              p.shape === "star"
                ? "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)"
                : undefined,
          }}
          animate={{
            y: [0, window.innerHeight + 40],
            rotate: [0, 360 * (Math.random() > 0.5 ? 1 : -1)],
            opacity: [1, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}

function Balloon({
  color,
  x,
  delay,
  size = 60,
}: { color: string; x: number; delay: number; size?: number }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: `${x}%`, bottom: "0" }}
      animate={{
        y: [0, -25, 0],
        rotate: [-3, 3, -3],
      }}
      transition={{
        duration: 3.5 + delay * 0.5,
        delay,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
      }}
    >
      {/* Balloon body */}
      <div
        className="rounded-full relative"
        style={{
          width: size,
          height: size * 1.15,
          background: `radial-gradient(circle at 35% 30%, rgba(255,255,255,0.5) 0%, ${color} 60%)`,
          boxShadow:
            "inset -4px -4px 8px rgba(0,0,0,0.15), 0 2px 12px rgba(0,0,0,0.1)",
        }}
      >
        {/* Shine */}
        <div
          className="absolute rounded-full"
          style={{
            width: "30%",
            height: "20%",
            top: "18%",
            left: "20%",
            background: "rgba(255,255,255,0.6)",
          }}
        />
        {/* Knot */}
        <div
          className="absolute left-1/2 -translate-x-1/2"
          style={{
            bottom: "-6px",
            width: "8px",
            height: "8px",
            background: color,
            borderRadius: "50%",
          }}
        />
      </div>
      {/* String */}
      <div
        className="absolute left-1/2 -translate-x-1/2"
        style={{
          top: size * 1.15 + 2,
          width: "1.5px",
          height: "70px",
          background: `linear-gradient(to bottom, ${color}88, transparent)`,
        }}
      />
    </motion.div>
  );
}

function CandleFlame() {
  return (
    <motion.div
      className="relative"
      style={{ width: 14, height: 22 }}
      animate={{
        scaleX: [1, 0.85, 1.1, 0.9, 1],
        scaleY: [1, 1.15, 0.9, 1.1, 1],
        rotate: [0, -4, 4, -2, 0],
      }}
      transition={{
        duration: 0.9,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
      }}
    >
      {/* Outer flame */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(ellipse at 50% 80%, #FF8C00 0%, #FFA500 40%, #FFD700 70%, #FFFDE7 100%)",
          borderRadius: "50% 50% 35% 35% / 60% 60% 40% 40%",
          filter: "blur(1px)",
          boxShadow:
            "0 0 8px 4px rgba(255, 160, 0, 0.4), 0 0 16px 6px rgba(255, 200, 0, 0.2)",
        }}
      />
      {/* Inner flame core */}
      <div
        className="absolute"
        style={{
          bottom: 2,
          left: "25%",
          width: "50%",
          height: "55%",
          background: "radial-gradient(ellipse, #FFFDE7 0%, #FFE082 60%)",
          borderRadius: "50% 50% 30% 30% / 60% 60% 40% 40%",
        }}
      />
    </motion.div>
  );
}

function BirthdayCake() {
  return (
    <div className="flex flex-col items-center">
      {/* Candles — 19 total, two rows: 10 + 9 */}
      <div className="flex flex-col items-center gap-0 mb-1">
        <div className="flex gap-2">
          <div key="r1c0" className="flex flex-col items-center">
            <CandleFlame />
            <div
              style={{
                width: 8,
                height: 32,
                background: "#E88AA8",
                borderRadius: "3px",
                boxShadow: "inset -2px 0 4px rgba(0,0,0,0.15)",
              }}
            />
          </div>
          <div key="r1c1" className="flex flex-col items-center">
            <CandleFlame />
            <div
              style={{
                width: 8,
                height: 32,
                background: "#C9A35A",
                borderRadius: "3px",
                boxShadow: "inset -2px 0 4px rgba(0,0,0,0.15)",
              }}
            />
          </div>
          <div key="r1c2" className="flex flex-col items-center">
            <CandleFlame />
            <div
              style={{
                width: 8,
                height: 32,
                background: "#9B7DB6",
                borderRadius: "3px",
                boxShadow: "inset -2px 0 4px rgba(0,0,0,0.15)",
              }}
            />
          </div>
          <div key="r1c3" className="flex flex-col items-center">
            <CandleFlame />
            <div
              style={{
                width: 8,
                height: 32,
                background: "#F3B4C6",
                borderRadius: "3px",
                boxShadow: "inset -2px 0 4px rgba(0,0,0,0.15)",
              }}
            />
          </div>
          <div key="r1c4" className="flex flex-col items-center">
            <CandleFlame />
            <div
              style={{
                width: 8,
                height: 32,
                background: "#7A4A67",
                borderRadius: "3px",
                boxShadow: "inset -2px 0 4px rgba(0,0,0,0.15)",
              }}
            />
          </div>
          <div key="r1c5" className="flex flex-col items-center">
            <CandleFlame />
            <div
              style={{
                width: 8,
                height: 32,
                background: "#E88AA8",
                borderRadius: "3px",
                boxShadow: "inset -2px 0 4px rgba(0,0,0,0.15)",
              }}
            />
          </div>
          <div key="r1c6" className="flex flex-col items-center">
            <CandleFlame />
            <div
              style={{
                width: 8,
                height: 32,
                background: "#C9A35A",
                borderRadius: "3px",
                boxShadow: "inset -2px 0 4px rgba(0,0,0,0.15)",
              }}
            />
          </div>
          <div key="r1c7" className="flex flex-col items-center">
            <CandleFlame />
            <div
              style={{
                width: 8,
                height: 32,
                background: "#9B7DB6",
                borderRadius: "3px",
                boxShadow: "inset -2px 0 4px rgba(0,0,0,0.15)",
              }}
            />
          </div>
          <div key="r1c8" className="flex flex-col items-center">
            <CandleFlame />
            <div
              style={{
                width: 8,
                height: 32,
                background: "#F3B4C6",
                borderRadius: "3px",
                boxShadow: "inset -2px 0 4px rgba(0,0,0,0.15)",
              }}
            />
          </div>
          <div key="r1c9" className="flex flex-col items-center">
            <CandleFlame />
            <div
              style={{
                width: 8,
                height: 32,
                background: "#7A4A67",
                borderRadius: "3px",
                boxShadow: "inset -2px 0 4px rgba(0,0,0,0.15)",
              }}
            />
          </div>
        </div>
        <div className="flex gap-2">
          <div key="r2c0" className="flex flex-col items-center">
            <CandleFlame />
            <div
              style={{
                width: 8,
                height: 32,
                background: "#E88AA8",
                borderRadius: "3px",
                boxShadow: "inset -2px 0 4px rgba(0,0,0,0.15)",
              }}
            />
          </div>
          <div key="r2c1" className="flex flex-col items-center">
            <CandleFlame />
            <div
              style={{
                width: 8,
                height: 32,
                background: "#C9A35A",
                borderRadius: "3px",
                boxShadow: "inset -2px 0 4px rgba(0,0,0,0.15)",
              }}
            />
          </div>
          <div key="r2c2" className="flex flex-col items-center">
            <CandleFlame />
            <div
              style={{
                width: 8,
                height: 32,
                background: "#9B7DB6",
                borderRadius: "3px",
                boxShadow: "inset -2px 0 4px rgba(0,0,0,0.15)",
              }}
            />
          </div>
          <div key="r2c3" className="flex flex-col items-center">
            <CandleFlame />
            <div
              style={{
                width: 8,
                height: 32,
                background: "#F3B4C6",
                borderRadius: "3px",
                boxShadow: "inset -2px 0 4px rgba(0,0,0,0.15)",
              }}
            />
          </div>
          <div key="r2c4" className="flex flex-col items-center">
            <CandleFlame />
            <div
              style={{
                width: 8,
                height: 32,
                background: "#7A4A67",
                borderRadius: "3px",
                boxShadow: "inset -2px 0 4px rgba(0,0,0,0.15)",
              }}
            />
          </div>
          <div key="r2c5" className="flex flex-col items-center">
            <CandleFlame />
            <div
              style={{
                width: 8,
                height: 32,
                background: "#E88AA8",
                borderRadius: "3px",
                boxShadow: "inset -2px 0 4px rgba(0,0,0,0.15)",
              }}
            />
          </div>
          <div key="r2c6" className="flex flex-col items-center">
            <CandleFlame />
            <div
              style={{
                width: 8,
                height: 32,
                background: "#C9A35A",
                borderRadius: "3px",
                boxShadow: "inset -2px 0 4px rgba(0,0,0,0.15)",
              }}
            />
          </div>
          <div key="r2c7" className="flex flex-col items-center">
            <CandleFlame />
            <div
              style={{
                width: 8,
                height: 32,
                background: "#9B7DB6",
                borderRadius: "3px",
                boxShadow: "inset -2px 0 4px rgba(0,0,0,0.15)",
              }}
            />
          </div>
          <div key="r2c8" className="flex flex-col items-center">
            <CandleFlame />
            <div
              style={{
                width: 8,
                height: 32,
                background: "#F3B4C6",
                borderRadius: "3px",
                boxShadow: "inset -2px 0 4px rgba(0,0,0,0.15)",
              }}
            />
          </div>
        </div>
      </div>

      {/* Top tier */}
      <div
        style={{
          width: 130,
          height: 50,
          background: "linear-gradient(to bottom, #F7C5D0, #E88AA8)",
          borderRadius: "8px 8px 0 0",
          position: "relative",
          boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
        }}
      >
        {/* Frosting drips */}
        {[15, 35, 55, 75, 95].map((pct) => (
          <div
            key={pct}
            style={{
              position: "absolute",
              top: -8,
              left: `${pct}%`,
              width: 14,
              height: 16,
              background: "rgba(255,255,255,0.85)",
              borderRadius: "0 0 8px 8px",
            }}
          />
        ))}
        {/* Decoration dots */}
        {[20, 45, 70].map((pct) => (
          <div
            key={pct}
            style={{
              position: "absolute",
              top: "30%",
              left: `${pct}%`,
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "#C9A35A",
            }}
          />
        ))}
      </div>

      {/* Middle tier */}
      <div
        style={{
          width: 180,
          height: 60,
          background: "linear-gradient(to bottom, #D4B8E0, #9B7DB6)",
          position: "relative",
          boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
        }}
      >
        {/* Frosting drips */}
        {[8, 22, 38, 55, 70, 85].map((pct) => (
          <div
            key={pct}
            style={{
              position: "absolute",
              top: -9,
              left: `${pct}%`,
              width: 16,
              height: 18,
              background: "rgba(255,255,255,0.85)",
              borderRadius: "0 0 10px 10px",
            }}
          />
        ))}
        {/* Rose decorations */}
        {[20, 50, 80].map((pct) => (
          <div
            key={pct}
            style={{
              position: "absolute",
              top: "28%",
              left: `${pct}%`,
              fontSize: 18,
            }}
          >
            🌸
          </div>
        ))}
      </div>

      {/* Bottom tier */}
      <div
        style={{
          width: 230,
          height: 70,
          background: "linear-gradient(to bottom, #F3B4C6, #C9748E)",
          borderRadius: "0 0 8px 8px",
          position: "relative",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        }}
      >
        {/* Frosting drips */}
        {[5, 18, 30, 45, 58, 72, 86].map((pct) => (
          <div
            key={pct}
            style={{
              position: "absolute",
              top: -10,
              left: `${pct}%`,
              width: 18,
              height: 20,
              background: "rgba(255,255,255,0.85)",
              borderRadius: "0 0 12px 12px",
            }}
          />
        ))}
        {/* Heart + stars decorations */}
        {(
          [
            ["♥", 15],
            ["✦", 38],
            ["♥", 62],
            ["✦", 85],
          ] as [string, number][]
        ).map(([symbol, leftPct]) => (
          <div
            key={leftPct}
            style={{
              position: "absolute",
              top: "30%",
              left: `${leftPct}%`,
              fontSize: 16,
            }}
          >
            {symbol}
          </div>
        ))}
      </div>

      {/* Cake plate */}
      <div
        style={{
          width: 260,
          height: 16,
          background: "linear-gradient(to bottom, #E8DCCF, #C9B89A)",
          borderRadius: "50%",
          boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
          marginTop: 4,
        }}
      />

      <p
        className="mt-5 text-xl font-script font-semibold"
        style={{ color: "#C9A35A", textShadow: "0 1px 4px rgba(0,0,0,0.1)" }}
      >
        Make a Wish! 🎂
      </p>
    </div>
  );
}

function SectionReveal({
  children,
  delay = 0,
}: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

// ─── Main App ────────────────────────────────────────────────────────────────

export default function App() {
  const [navSolid, setNavSolid] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Music player state
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch(() => {});
    }
    setIsPlaying(!isPlaying);
  }, [isPlaying]);

  const handleSeek = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const audio = audioRef.current;
      if (!audio || duration === 0) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const ratio = Math.max(0, Math.min(1, x / rect.width));
      audio.currentTime = ratio * duration;
    },
    [duration],
  );

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  // Nav scroll behavior
  useEffect(() => {
    const handleScroll = () => setNavSolid(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  }, []);

  const prevSlide = useCallback(
    () => setGalleryIndex((i) => (i - 1 + MEMORIES.length) % MEMORIES.length),
    [],
  );
  const nextSlide = useCallback(
    () => setGalleryIndex((i) => (i + 1) % MEMORIES.length),
    [],
  );

  return (
    <div
      className="relative min-h-screen overflow-x-hidden"
      style={{
        background:
          "linear-gradient(160deg, #B9A0C9 0%, #D4B0D2 35%, #E9B5C5 70%, #F3C8C8 100%)",
      }}
    >
      {/* Global floating hearts */}
      <FloatingHeartsLayer />
      {/* Confetti */}
      <ConfettiLayer />

      {/* ═══════════════════════════════════════════
          NAVIGATION
      ═══════════════════════════════════════════ */}
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: navSolid ? "rgba(251, 242, 230, 0.95)" : "transparent",
          backdropFilter: navSolid ? "blur(16px)" : "none",
          boxShadow: navSolid ? "0 1px 24px rgba(122, 74, 103, 0.14)" : "none",
        }}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Wordmark */}
          <button
            type="button"
            onClick={() => scrollTo("home")}
            className="flex items-center gap-2 text-plum hover:opacity-80 transition-opacity"
            data-ocid="nav.link"
          >
            <span
              className="font-great-vibes text-2xl"
              style={{
                color: navSolid ? "#7A4A67" : "white",
                textShadow: navSolid ? "none" : "0 1px 8px rgba(0,0,0,0.3)",
              }}
            >
              MY LOVE
            </span>
            <Heart
              className="w-4 h-4 animate-heart-float"
              style={{
                color: navSolid ? "#E88AA8" : "#FFD0E0",
                fill: navSolid ? "#E88AA8" : "#FFD0E0",
              }}
            />
          </button>

          {/* Desktop nav links */}
          <ul className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <button
                  type="button"
                  onClick={() => scrollTo(link.href.slice(1))}
                  className="text-sm font-medium transition-colors hover:opacity-75"
                  style={{
                    color: navSolid ? "#2B2B2B" : "white",
                    textShadow: navSolid ? "none" : "0 1px 4px rgba(0,0,0,0.2)",
                  }}
                  data-ocid="nav.link"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <button
            type="button"
            onClick={() => scrollTo("celebration")}
            className="hidden md:block px-5 py-2 rounded-full text-white text-sm font-medium transition-all duration-200 hover:shadow-gold hover:scale-105"
            style={{
              background: "#7A4A67",
              boxShadow: "0 2px 12px rgba(122,74,103,0.35)",
            }}
            data-ocid="nav.primary_button"
          >
            Celebrate Her ♥
          </button>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden p-2 rounded-lg"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{ color: navSolid ? "#7A4A67" : "white" }}
            data-ocid="nav.toggle"
            aria-label="Toggle menu"
          >
            <div
              className="w-6 h-0.5 mb-1.5 transition-all"
              style={{ background: "currentColor" }}
            />
            <div
              className="w-6 h-0.5 mb-1.5 transition-all"
              style={{ background: "currentColor" }}
            />
            <div
              className="w-6 h-0.5 transition-all"
              style={{ background: "currentColor" }}
            />
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden bg-cream/95 backdrop-blur-lg px-6 pb-4"
            >
              {NAV_LINKS.map((link) => (
                <button
                  type="button"
                  key={link.label}
                  onClick={() => scrollTo(link.href.slice(1))}
                  className="block w-full text-left py-2.5 text-sm font-medium text-plum border-b border-border/50 last:border-0"
                  data-ocid="nav.link"
                >
                  {link.label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* ═══════════════════════════════════════════
          HERO SECTION
      ═══════════════════════════════════════════ */}
      <section
        id="home"
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      >
        {/* BG image with overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-bg.dim_1400x900.jpg')",
            opacity: 0.35,
          }}
        />

        {/* Sparkle field */}
        <SparkleField />

        {/* Balloons — left cluster */}
        <div
          className="absolute left-0 bottom-0 h-full w-1/4 pointer-events-none"
          aria-hidden="true"
        >
          <Balloon color="#E88AA8" x={5} delay={0} size={55} />
          <Balloon color="#C9A35A" x={20} delay={0.8} size={45} />
          <Balloon color="#D4B8E0" x={12} delay={1.5} size={65} />
        </div>

        {/* Balloons — right cluster */}
        <div
          className="absolute right-0 bottom-0 h-full w-1/4 pointer-events-none"
          aria-hidden="true"
        >
          <Balloon color="#F3B4C6" x={65} delay={0.4} size={58} />
          <Balloon color="#9B7DB6" x={80} delay={1.2} size={48} />
          <Balloon color="#C9A35A" x={90} delay={0.6} size={60} />
        </div>

        {/* Hero content */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          {/* Sparkle decoration above */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center gap-3 mb-4"
          >
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{ rotate: [0, 180, 360], scale: [0.8, 1.2, 0.8] }}
                transition={{
                  duration: 3 + i,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: i * 0.4,
                }}
              >
                <Star
                  className="w-5 h-5"
                  style={{ color: "#C9A35A", fill: "#C9A35A" }}
                />
              </motion.div>
            ))}
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-great-vibes leading-tight mb-4"
            style={{
              fontSize: "clamp(52px, 9vw, 88px)",
              background:
                "linear-gradient(90deg, #C9A35A, #F5D696, #C9A35A, #8A6A33, #C9A35A)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              animation: "text-shimmer 4s linear infinite",
              filter: "drop-shadow(0 2px 8px rgba(138, 106, 51, 0.4))",
            }}
          >
            Happy Birthday, Iffu My Babby!
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="font-serif text-xl md:text-2xl mb-3"
            style={{
              color: "rgba(255,255,255,0.92)",
              textShadow: "0 1px 8px rgba(0,0,0,0.3)",
            }}
          >
            Every moment with you is a gift I cherish forever
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="font-sans text-base md:text-lg mb-10 max-w-lg mx-auto"
            style={{
              color: "rgba(255,255,255,0.8)",
              textShadow: "0 1px 4px rgba(0,0,0,0.2)",
            }}
          >
            Today and every day, you make my world more beautiful than I ever
            imagined possible.
          </motion.p>

          {/* CTA button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <button
              type="button"
              onClick={() => scrollTo("memories")}
              className="group inline-flex items-center gap-2 px-8 py-4 rounded-full text-white font-medium text-base transition-all duration-300 hover:scale-105 hover:shadow-lg"
              style={{
                background: "linear-gradient(135deg, #7A4A67, #9B5880)",
                boxShadow:
                  "0 4px 20px rgba(122, 74, 103, 0.5), inset 0 1px 0 rgba(255,255,255,0.2)",
              }}
              data-ocid="hero.primary_button"
            >
              <span>Explore Our Magic</span>
              <motion.span
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
              >
                ↓
              </motion.span>
            </button>
          </motion.div>

          {/* Music Player */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            className="mt-8 w-full max-w-sm mx-auto"
          >
            {/* Hidden audio element */}
            <audio
              ref={audioRef}
              src="/assets/tum_ho_toh_saiyaara.mp3"
              onTimeUpdate={() =>
                setCurrentTime(audioRef.current?.currentTime ?? 0)
              }
              onLoadedMetadata={() =>
                setDuration(audioRef.current?.duration ?? 0)
              }
              onEnded={() => setIsPlaying(false)}
              className="hidden"
            >
              <track kind="captions" />
            </audio>

            {/* Player card */}
            <div
              className="rounded-2xl px-5 py-4 flex flex-col gap-3"
              style={{
                background: "rgba(255,255,255,0.12)",
                backdropFilter: "blur(16px)",
                border: "1px solid rgba(255,255,255,0.2)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
              }}
            >
              {/* Top row: icon + song name + animated bars */}
              <div className="flex items-center gap-3">
                <Music
                  className="w-4 h-4 flex-shrink-0"
                  style={{ color: "rgba(255,255,255,0.7)" }}
                />
                <div className="flex-1 min-w-0">
                  <p
                    className="text-sm font-semibold truncate"
                    style={{ color: "rgba(255,255,255,0.95)" }}
                  >
                    Tum Ho Toh
                  </p>
                  <p
                    className="text-xs truncate"
                    style={{ color: "rgba(255,255,255,0.6)" }}
                  >
                    ♪ Our favourite song
                  </p>
                </div>
                {/* Animated music bars */}
                <div className="flex items-end gap-0.5 h-5 flex-shrink-0">
                  {[1, 2, 3, 4].map((i) => (
                    <motion.div
                      key={i}
                      className="w-1 rounded-full"
                      style={{ background: "rgba(255,255,255,0.75)" }}
                      animate={
                        isPlaying
                          ? { height: ["30%", "90%", "50%", "80%", "30%"] }
                          : { height: "30%" }
                      }
                      transition={
                        isPlaying
                          ? {
                              duration: 0.8 + i * 0.1,
                              repeat: Number.POSITIVE_INFINITY,
                              delay: i * 0.1,
                            }
                          : { duration: 0.3 }
                      }
                    />
                  ))}
                </div>
              </div>

              {/* Progress bar */}
              <div
                role="slider"
                aria-label="Seek"
                aria-valuenow={Math.round(progress)}
                aria-valuemin={0}
                aria-valuemax={100}
                tabIndex={0}
                data-ocid="music.canvas_target"
                className="relative h-1.5 rounded-full cursor-pointer group"
                style={{ background: "rgba(255,255,255,0.2)" }}
                onClick={handleSeek}
                onKeyDown={(e) => {
                  if (!audioRef.current || duration === 0) return;
                  if (e.key === "ArrowRight")
                    audioRef.current.currentTime = Math.min(
                      duration,
                      currentTime + 5,
                    );
                  if (e.key === "ArrowLeft")
                    audioRef.current.currentTime = Math.max(0, currentTime - 5);
                }}
              >
                <div
                  className="absolute left-0 top-0 h-full rounded-full transition-all duration-100"
                  style={{
                    width: `${progress}%`,
                    background: "rgba(255,255,255,0.9)",
                  }}
                />
                {/* Scrubber thumb */}
                <div
                  className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{
                    left: `calc(${progress}% - 6px)`,
                    background: "white",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
                  }}
                />
              </div>

              {/* Bottom row: play/pause + time */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  data-ocid="music.primary_button"
                  onClick={togglePlay}
                  className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-200 hover:scale-110 active:scale-95"
                  style={{
                    background: "rgba(255,255,255,0.9)",
                    boxShadow: "0 2px 12px rgba(0,0,0,0.2)",
                  }}
                  aria-label={isPlaying ? "Pause" : "Play"}
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4" style={{ color: "#d94f7e" }} />
                  ) : (
                    <Play
                      className="w-4 h-4 ml-0.5"
                      style={{ color: "#d94f7e" }}
                    />
                  )}
                </button>
                <div className="flex-1 flex justify-between items-center">
                  <span
                    className="text-xs tabular-nums"
                    style={{ color: "rgba(255,255,255,0.7)" }}
                  >
                    {formatTime(currentTime)}
                  </span>
                  <span
                    className="text-xs tabular-nums"
                    style={{ color: "rgba(255,255,255,0.5)" }}
                  >
                    {duration > 0 ? formatTime(duration) : "--:--"}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Number.POSITIVE_INFINITY }}
        >
          <div
            className="w-6 h-10 rounded-full border-2 flex items-start justify-center pt-2"
            style={{ borderColor: "rgba(255,255,255,0.5)" }}
          >
            <div
              className="w-1 h-2 rounded-full"
              style={{ background: "rgba(255,255,255,0.7)" }}
            />
          </div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════
          MEMORIES / GALLERY SECTION
      ═══════════════════════════════════════════ */}
      <section
        id="memories"
        className="relative py-24 px-6"
        style={{
          background: "rgba(251, 242, 230, 0.92)",
          backdropFilter: "blur(2px)",
        }}
      >
        {/* Decorative hearts */}
        <div
          className="absolute inset-0 pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          {[10, 30, 60, 80].map((x, i) => (
            <motion.div
              key={x}
              className="absolute"
              style={{ left: `${x}%`, top: `${20 + i * 15}%` }}
              animate={{ y: [0, -15, 0], rotate: [-5, 5, -5] }}
              transition={{
                duration: 3 + i * 0.5,
                repeat: Number.POSITIVE_INFINITY,
                delay: i * 0.7,
              }}
            >
              <Heart
                className="w-6 h-6 opacity-20"
                style={{ color: "#E88AA8", fill: "#E88AA8" }}
              />
            </motion.div>
          ))}
        </div>

        <div className="max-w-6xl mx-auto">
          <SectionReveal>
            <div className="text-center mb-14">
              <div className="flex items-center justify-center gap-3 mb-3">
                <Heart
                  className="w-6 h-6"
                  style={{ color: "#E88AA8", fill: "#E88AA8" }}
                />
                <span
                  className="text-sm font-medium uppercase tracking-widest"
                  style={{ color: "#9B7DB6" }}
                >
                  With Love
                </span>
                <Heart
                  className="w-6 h-6"
                  style={{ color: "#E88AA8", fill: "#E88AA8" }}
                />
              </div>
              <h2
                className="font-serif font-bold mb-3"
                style={{ fontSize: "clamp(28px, 5vw, 44px)", color: "#2B2B2B" }}
              >
                Our Sweetest Memories
              </h2>
              <p className="font-sans text-gray-500 max-w-md mx-auto">
                Every picture tells the story of us — a love story I never want
                to stop writing.
              </p>
            </div>
          </SectionReveal>

          {/* Gallery carousel */}
          <SectionReveal delay={0.2}>
            <div className="relative">
              {/* Cards row — desktop shows 3, mobile shows 1 */}
              <div className="flex items-center justify-center gap-4 md:gap-6 overflow-hidden py-8 px-4">
                <AnimatePresence mode="popLayout">
                  {[-2, -1, 0, 1, 2].map((offset) => {
                    const idx =
                      (galleryIndex + offset + MEMORIES.length * 10) %
                      MEMORIES.length;
                    const mem = MEMORIES[idx];
                    const isCenter = offset === 0;
                    const isVisible = Math.abs(offset) <= 1;

                    return (
                      <motion.div
                        key={`${galleryIndex}-${offset}`}
                        className={`polaroid flex-shrink-0 ${
                          isCenter ? "" : "hidden md:block"
                        } ${!isVisible && offset !== 2 && offset !== -2 ? "hidden" : ""}`}
                        style={{
                          rotate: `${mem.rotation}deg`,
                          scale: isCenter ? 1 : 0.85,
                          opacity: isCenter ? 1 : 0.7,
                          zIndex: isCenter ? 10 : 5 - Math.abs(offset),
                          width: "clamp(160px, 22vw, 210px)",
                        }}
                        data-caption={mem.caption}
                        animate={{
                          scale: isCenter ? 1 : 0.85,
                          opacity: isCenter ? 1 : 0.7,
                        }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                        data-ocid={`memories.item.${idx + 1}`}
                      >
                        {/* Real photo */}
                        <div
                          className="w-full aspect-square overflow-hidden"
                          style={{ minHeight: 160 }}
                        >
                          <img
                            src={mem.photo}
                            alt={mem.caption}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>

              {/* Caption */}
              <div className="text-center mb-6">
                <motion.p
                  key={galleryIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-script text-lg"
                  style={{ color: "#7A4A67" }}
                >
                  {MEMORIES[galleryIndex].caption}
                </motion.p>
              </div>

              {/* Navigation arrows */}
              <div className="flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={prevSlide}
                  className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{
                    background: "rgba(122, 74, 103, 0.1)",
                    border: "1.5px solid rgba(122, 74, 103, 0.3)",
                    color: "#7A4A67",
                  }}
                  data-ocid="memories.pagination_prev"
                  aria-label="Previous memory"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {/* Dots */}
                <div className="flex gap-2">
                  {MEMORIES.map((mem, i) => (
                    <button
                      type="button"
                      key={mem.id}
                      onClick={() => setGalleryIndex(i)}
                      className="transition-all duration-300 rounded-full"
                      style={{
                        width: i === galleryIndex ? 20 : 8,
                        height: 8,
                        background:
                          i === galleryIndex
                            ? "#7A4A67"
                            : "rgba(122, 74, 103, 0.3)",
                      }}
                      data-ocid="memories.tab"
                      aria-label={`Go to memory ${i + 1}`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={nextSlide}
                  className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{
                    background: "rgba(122, 74, 103, 0.1)",
                    border: "1.5px solid rgba(122, 74, 103, 0.3)",
                    color: "#7A4A67",
                  }}
                  data-ocid="memories.pagination_next"
                  aria-label="Next memory"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          CELEBRATION: MESSAGE + CAKE
      ═══════════════════════════════════════════ */}
      <section
        id="celebration"
        className="relative py-24 px-6"
        style={{
          background:
            "linear-gradient(160deg, #F0E8F5 0%, #FAF0F5 50%, #FBF2E6 100%)",
        }}
      >
        <div className="max-w-6xl mx-auto">
          <SectionReveal>
            <div className="text-center mb-14">
              <div className="flex items-center justify-center gap-3 mb-3">
                <Sparkles className="w-5 h-5" style={{ color: "#C9A35A" }} />
                <span
                  className="text-sm font-medium uppercase tracking-widest"
                  style={{ color: "#9B7DB6" }}
                >
                  Celebrate
                </span>
                <Sparkles className="w-5 h-5" style={{ color: "#C9A35A" }} />
              </div>
              <h2
                className="font-serif font-bold"
                style={{ fontSize: "clamp(28px, 5vw, 44px)", color: "#2B2B2B" }}
              >
                Happy Birthday, Iffu My Babby
              </h2>
            </div>
          </SectionReveal>

          <div className="grid md:grid-cols-2 gap-10 items-center">
            {/* Birthday Message */}
            <SectionReveal delay={0.1}>
              <div
                className="p-8 md:p-10 rounded-3xl paper-card"
                style={{
                  boxShadow:
                    "0 8px 40px rgba(122, 74, 103, 0.12), 0 2px 8px rgba(0,0,0,0.06)",
                }}
              >
                <h3
                  className="font-serif font-bold text-2xl md:text-3xl mb-6"
                  style={{ color: "#2B2B2B" }}
                >
                  My Birthday Message
                </h3>

                <div
                  className="space-y-4 font-sans text-base leading-relaxed"
                  style={{ color: "#555555" }}
                >
                  <p>
                    My dearest love, on this beautiful day that brought you into
                    the world — I want you to know that every single morning I
                    wake up grateful that our paths crossed. You are my favorite
                    adventure, my greatest blessing, and the reason every
                    ordinary day feels extraordinary.
                  </p>
                  <p>
                    Your laugh is my favorite sound. Your smile is my favorite
                    sight. The way you see beauty in everything reminds me that
                    the world is truly a magical place — especially when I'm
                    standing beside you.
                  </p>
                  <p>
                    Today is your day, my love. May it be filled with all the
                    joy and wonder you bring into my life every single day. You
                    deserve the whole universe — and I will spend every day
                    trying to give it to you.
                  </p>
                  <p
                    className="font-script text-xl"
                    style={{ color: "#7A4A67" }}
                  >
                    Yours, completely and always. ♥
                  </p>
                </div>
              </div>
            </SectionReveal>

            {/* Cake section */}
            <SectionReveal delay={0.2}>
              <div
                className="rounded-3xl flex flex-col items-center justify-center py-12 px-8"
                style={{
                  background: "linear-gradient(145deg, #7B6A8E, #9B7DB6)",
                  boxShadow: "0 12px 40px rgba(123, 106, 142, 0.35)",
                }}
              >
                {/* Stars decoration */}
                <div className="flex gap-3 mb-6" aria-hidden="true">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      animate={{
                        rotate: [0, 180, 360],
                        scale: [0.8, 1.2, 0.8],
                      }}
                      transition={{
                        duration: 3 + i,
                        repeat: Number.POSITIVE_INFINITY,
                        delay: i * 0.5,
                      }}
                    >
                      <Star
                        className="w-5 h-5"
                        style={{ color: "#F5D696", fill: "#F5D696" }}
                      />
                    </motion.div>
                  ))}
                </div>

                <BirthdayCake />

                <div className="mt-6 text-center">
                  <p
                    className="font-sans text-sm"
                    style={{ color: "rgba(255,255,255,0.7)" }}
                  >
                    A wish for every candle — one for each
                  </p>
                  <p
                    className="font-sans text-sm"
                    style={{ color: "rgba(255,255,255,0.7)" }}
                  >
                    beautiful year of you ✨
                  </p>
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          LOVE NOTE SECTION
      ═══════════════════════════════════════════ */}
      <section
        id="love-note"
        className="relative py-24 px-6"
        style={{ background: "rgba(251, 242, 230, 0.96)" }}
      >
        {/* Decorative sparkles */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
        >
          {[5, 20, 40, 60, 80, 95].map((x, i) => (
            <motion.div
              key={x}
              className="absolute"
              style={{ left: `${x}%`, top: `${10 + ((i * 17) % 70)}%` }}
              animate={{ opacity: [0.1, 0.8, 0.1], scale: [0.6, 1.2, 0.6] }}
              transition={{
                duration: 2 + i * 0.3,
                repeat: Number.POSITIVE_INFINITY,
                delay: i * 0.4,
              }}
            >
              <Sparkles className="w-4 h-4" style={{ color: "#C9A35A" }} />
            </motion.div>
          ))}
        </div>

        <div className="max-w-5xl mx-auto">
          <SectionReveal>
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-3 mb-3">
                <Heart
                  className="w-5 h-5"
                  style={{ color: "#E88AA8", fill: "#E88AA8" }}
                />
                <span
                  className="text-sm font-medium uppercase tracking-widest"
                  style={{ color: "#9B7DB6" }}
                >
                  Just for You
                </span>
                <Heart
                  className="w-5 h-5"
                  style={{ color: "#E88AA8", fill: "#E88AA8" }}
                />
              </div>
              <h2
                className="font-serif font-bold"
                style={{ fontSize: "clamp(28px, 5vw, 44px)", color: "#2B2B2B" }}
              >
                A Love Note For You
              </h2>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.15}>
            {/* Book / greeting card layout */}
            <div
              className="rounded-3xl overflow-hidden"
              style={{
                boxShadow:
                  "0 16px 60px rgba(122, 74, 103, 0.2), 0 4px 16px rgba(0,0,0,0.08)",
              }}
              data-ocid="love-note.card"
            >
              <div className="grid md:grid-cols-2">
                {/* Left page — photo slot */}
                <div
                  className="relative min-h-[400px] flex items-center justify-center"
                  style={{
                    background:
                      "linear-gradient(135deg, #F3D7E8 0%, #E8C8D8 40%, #D4B8D0 100%)",
                  }}
                >
                  {/* Book spine center line (desktop) */}
                  <div
                    className="absolute right-0 top-0 bottom-0 w-px hidden md:block"
                    style={{
                      background: "rgba(122, 74, 103, 0.15)",
                      boxShadow: "1px 0 4px rgba(122,74,103,0.08)",
                    }}
                  />

                  <div className="text-center px-8">
                    {/* Real photo */}
                    <div
                      className="w-48 h-48 md:w-56 md:h-56 mx-auto mb-4 overflow-hidden rounded-2xl"
                      style={{ boxShadow: "0 4px 20px rgba(122,74,103,0.25)" }}
                    >
                      <img
                        src="/assets/snapchat-650727823-019d59cd-ceee-7710-a6c1-3b8e7ef67201.jpg"
                        alt="My love"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p
                      className="font-script text-base"
                      style={{ color: "rgba(122,74,103,0.7)" }}
                    >
                      The face I love most ♥
                    </p>
                  </div>
                </div>

                {/* Right page — love note */}
                <div
                  className="paper-card p-8 md:p-10 flex flex-col justify-between"
                  style={{ minHeight: 400 }}
                >
                  {/* Decorative corner */}
                  <div className="flex justify-end mb-2">
                    <Heart
                      className="w-5 h-5"
                      style={{ color: "#E88AA8", fill: "#E88AA8" }}
                    />
                  </div>

                  <div className="flex-1">
                    <p
                      className="font-script text-base leading-loose mb-3"
                      style={{ color: "#3A2A35", fontSize: "17px" }}
                    >
                      My dearest love,
                    </p>
                    <div
                      className="font-script leading-loose space-y-3"
                      style={{ color: "#4A3545", fontSize: "15px" }}
                    >
                      <p>
                        There are not enough words in any language to tell you
                        how deeply, completely, and eternally you are loved.
                        From the very first moment I knew you were someone
                        special — and every day since, you have only proven me
                        right.
                      </p>
                      <p>
                        You are the poetry in my everyday prose, the unexpected
                        melody in my ordinary days. Being yours is the greatest
                        honor of my life.
                      </p>
                      <p>
                        Happy Birthday, Iffu My Babby. May this year bring you
                        every dream you've ever dared to dream. I'll be right
                        here, cheering you on, every single step.
                      </p>
                    </div>
                  </div>

                  <div className="mt-6">
                    <p
                      className="font-script text-xl"
                      style={{ color: "#7A4A67" }}
                    >
                      Forever Yours,
                    </p>
                    <motion.p
                      className="font-great-vibes text-3xl mt-1"
                      style={{ color: "#C9A35A" }}
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{
                        duration: 2.5,
                        repeat: Number.POSITIVE_INFINITY,
                      }}
                    >
                      With all my love ♥
                    </motion.p>
                  </div>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          FOOTER
      ═══════════════════════════════════════════ */}
      <footer
        className="relative py-14 px-6 text-center"
        style={{
          background:
            "linear-gradient(135deg, #7A4A67 0%, #9B5880 50%, #7A4A67 100%)",
        }}
      >
        {/* Sparkle decoration */}
        <div
          className="absolute inset-0 pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          {[8, 25, 50, 72, 90].map((x, i) => (
            <motion.div
              key={x}
              className="absolute"
              style={{ left: `${x}%`, top: `${20 + ((i * 20) % 60)}%` }}
              animate={{ opacity: [0.1, 0.6, 0.1], scale: [0.5, 1, 0.5] }}
              transition={{
                duration: 2 + i * 0.4,
                repeat: Number.POSITIVE_INFINITY,
                delay: i * 0.6,
              }}
            >
              <Sparkles
                className="w-4 h-4"
                style={{ color: "rgba(245, 214, 150, 0.6)" }}
              />
            </motion.div>
          ))}
        </div>

        <div className="relative z-10 max-w-2xl mx-auto">
          {/* Main message */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <Heart
                className="w-6 h-6 animate-heart-float"
                style={{ color: "#F3B4C6", fill: "#F3B4C6" }}
              />
              <Heart
                className="w-5 h-5 animate-heart-float"
                style={{
                  color: "#C9A35A",
                  fill: "#C9A35A",
                  animationDelay: "0.5s",
                }}
              />
              <Heart
                className="w-6 h-6 animate-heart-float"
                style={{
                  color: "#F3B4C6",
                  fill: "#F3B4C6",
                  animationDelay: "1s",
                }}
              />
            </div>

            <h2
              className="font-great-vibes mb-2"
              style={{ fontSize: "clamp(28px, 5vw, 42px)", color: "#F5D696" }}
            >
              Happy Birthday, Iffu My Babby
            </h2>
            <p
              className="font-sans text-base mb-1"
              style={{ color: "rgba(243, 180, 198, 0.9)" }}
            >
              Today and Every Day ♥
            </p>
          </motion.div>

          {/* Nav links */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-8 mb-6">
            {NAV_LINKS.map((link) => (
              <button
                type="button"
                key={link.label}
                onClick={() => scrollTo(link.href.slice(1))}
                className="text-sm transition-opacity hover:opacity-100 opacity-70"
                style={{ color: "rgba(255,255,255,0.8)" }}
                data-ocid="footer.link"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Divider */}
          <div
            className="mx-auto mb-6"
            style={{
              width: 60,
              height: 1,
              background: "rgba(245, 214, 150, 0.4)",
            }}
          />

          {/* Caffeine attribution */}
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>
            © {new Date().getFullYear()}. Made with{" "}
            <Heart
              className="inline w-3 h-3"
              style={{ color: "#F3B4C6", fill: "#F3B4C6" }}
            />{" "}
            using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:opacity-80 transition-opacity"
              style={{ color: "rgba(255,255,255,0.5)" }}
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
