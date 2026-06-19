import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import LightRays from "./components/LightRays";
// Removed BackgroundAnimations to improve performance
import { Hero } from "./components/Hero";
import { Summary } from "./components/Summary";
import { Timeline } from "./components/Timeline";
import { Projects } from "./components/Projects";
import { Education } from "./components/Education";
import { Skills } from "./components/Skills";
import { Contact } from "./components/Contact";
import OrbitImages from "./components/OrbitImages";

function ParallaxBackground(): React.ReactElement {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  // Reduced complexity: removed multiple radial gradients and heavy blurs
  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden pointer-events-none h-full">
      <motion.div
        style={{ y }}
        className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,rgba(9,9,11,0.3)_50%,rgba(9,9,11,0.8)_100%)]"
      />
    </div>
  );
}

function App(): React.ReactElement {
  return (
    <div className="relative min-h-screen bg-zinc-950">
      <div className="fixed inset-0 z-0 flex items-center justify-center pointer-events-none">
        <div className="absolute inset-0 w-full h-full">
          <LightRays
            raysOrigin="top-center"
            raysColor="#ffffff"
            raysSpeed={1}
            lightSpread={1}
            rayLength={2}
            pulsating={false}
            fadeDistance={1}
            saturation={1}
            followMouse
            mouseInfluence={0.1}
            noiseAmount={0}
            distortion={0}
            className="w-full h-full opacity-100"
          />
        </div>
      </div>
      {/* BackgroundAnimations removed for performance - Galaxy provides the main visual */}
      <ParallaxBackground />
      <main className="relative">
        <Hero />
        <Summary />
        <Timeline />
        <Projects />
        <Education />
        <div className="relative w-full h-[400px] flex items-center justify-center overflow-hidden my-20">
          <OrbitImages
            images={[
              "https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg",
              "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg",
              "https://raw.githubusercontent.com/devicons/devicon/master/icons/postgresql/postgresql-original.svg",
              "https://raw.githubusercontent.com/devicons/devicon/master/icons/docker/docker-original.svg",
              "https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg",
              "https://raw.githubusercontent.com/devicons/devicon/master/icons/fastapi/fastapi-original.svg",
            ]}
            shape="ellipse"
            radiusX={340}
            radiusY={80}
            rotation={-8}
            duration={30}
            itemSize={80}
            responsive={true}
            radius={160}
            direction="normal"
            fill
            showPath
            paused={false}
          />
        </div>
        <Skills />
        <Contact />
      </main>
    </div>
  );
}

export default App;
