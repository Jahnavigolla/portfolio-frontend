// src/ParticlesBg.jsx
import { useCallback } from "react";
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

export default function ParticlesBg() {
  const init = useCallback(async (engine) => {
    // load a smaller bundle for performance
    await loadSlim(engine);
  }, []);

  return (
    <Particles
      id="tsparticles"
      init={init}
      className="absolute inset-0 -z-10 pointer-events-none" 
      options={{
        fullScreen: false,
        fpsLimit: 60,
        background: { color: "transparent" },
        particles: {
          number: { value: 90, density: { enable: true, area: 800 } }, // more dots
          color: { value: "#ec4899" }, // pink color for dots
          links: {
            enable: true,
            distance: 130,
            color: "#f472b6", // pink for connecting lines
            opacity: 0.5,
            width: 1.5,
          },
          move: { enable: true, speed: 1.2, outModes: "bounce" },
          size: { value: { min: 2, max: 4 } }, // bigger dots
          opacity: { value: 0.6 },
        },
        interactivity: {
          events: { onHover: { enable: true, mode: "repulse" } },
          modes: { repulse: { distance: 80, speed: 0.8 } },
        },
        detectRetina: true,
      }}
    />
  );
}
