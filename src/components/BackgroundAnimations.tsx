import { motion } from "framer-motion";

const ORBS = [
  { size: 320, x: "10%", y: "15%", duration: 25, delay: 0 },
  { size: 240, x: "75%", y: "40%", duration: 30, delay: 2 },
  { size: 200, x: "50%", y: "70%", duration: 28, delay: 1 },
  { size: 160, x: "85%", y: "80%", duration: 22, delay: 3 },
  { size: 280, x: "20%", y: "55%", duration: 26, delay: 1.5 },
];

const STARS = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${(i * 7 + 13) % 100}%`,
  top: `${(i * 11 + 31) % 100}%`,
  size: (i % 3) + 1,
  duration: 2.5 + (i % 10) * 0.4,
  delay: i * 0.15,
}));

const SHOOTING_STARS = [
  { id: 0, startX: "110%", startY: "5%", travelX: "-150%", travelY: "95%", duration: 1.4, repeatDelay: 6, delay: 0 },
  { id: 1, startX: "105%", startY: "20%", travelX: "-140%", travelY: "90%", duration: 1.2, repeatDelay: 8, delay: 2.5 },
  { id: 2, startX: "115%", startY: "0%", travelX: "-160%", travelY: "100%", duration: 1.6, repeatDelay: 10, delay: 5 },
];

export function BackgroundAnimations(): React.ReactElement {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden"
      aria-hidden
    >
      {/* Slow-drifting gradient orbs */}
      {ORBS.map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-indigo-500/20 blur-[100px]"
          style={{
            width: orb.size,
            height: orb.size,
            left: orb.x,
            top: orb.y,
            x: "-50%",
            y: "-50%",
          }}
          animate={{
            x: ["-50%", "-45%", "-55%", "-50%"],
            y: ["-50%", "-55%", "-45%", "-50%"],
            scale: [1, 1.08, 0.95, 1],
          }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: orb.delay,
          }}
        />
      ))}

      {/* Subtle violet accent orb */}
      <motion.div
        className="absolute left-2/3 top-1/4 h-64 w-64 rounded-full bg-violet-500/15 blur-[80px]"
        animate={{
          x: [0, 30, -20, 0],
          y: [0, -20, 25, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Shooting stars */}
      {SHOOTING_STARS.map((star) => (
        <motion.div
          key={`shooting-${star.id}`}
          className="absolute h-0.5 w-28 origin-right"
          style={{
            left: star.startX,
            top: star.startY,
            background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.15) 30%, rgba(255,255,255,0.5) 60%, rgba(255,255,255,0.85) 100%)",
            transform: "rotate(-45deg)",
            boxShadow: "0 0 6px 1px rgba(255,255,255,0.4)",
          }}
          initial={{ x: 0, y: 0, opacity: 0 }}
          animate={{
            x: [0, star.travelX],
            y: [0, star.travelY],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            repeatDelay: star.repeatDelay,
            delay: star.delay,
            ease: "linear",
          }}
        />
      ))}

      {/* Twinkling stars */}
      {STARS.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-white"
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
          }}
          animate={{
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: star.delay,
          }}
        />
      ))}
    </div>
  );
}

export default BackgroundAnimations;
