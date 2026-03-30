import createGlobe from "cobe";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "../lib/utils";

const GLOBE_CONFIG = {
  width: 800,
  height: 800,
  onRender: () => {},
  devicePixelRatio: 2,
  phi: 0,
  theta: 0.3,
  dark: 1,
  diffuse: 0.4,
  mapSamples: 16000,
  mapBrightness: 1.2,
  baseColor: [1, 1, 1],
  markerColor: [100 / 255, 181 / 255, 246 / 255], // accent-blue #64B5F6
  glowColor: [179 / 255, 136 / 255, 255 / 255], // accent-purple #B388FF
  markers: [
    { location: [40.7128, -74.0060], size: 0.08 },  // New York
    { location: [48.8566, 2.3522], size: 0.08 },    // Paris, France
    { location: [34.0522, -118.2437], size: 0.08 }, // Los Angeles
    { location: [37.7749, -122.4194], size: 0.07 }, // San Francisco
    { location: [29.7604, -95.3698], size: 0.07 },  // Houston, TX
    { location: [29.9511, -90.0715], size: 0.06 },  // New Orleans
    { location: [25.7617, -80.1918], size: 0.06 },  // Miami
    { location: [30.0444, 31.2357], size: 0.08 },   // Cairo, Egypt
    { location: [37.9838, 23.7275], size: 0.07 },   // Athens, Greece
  ],
};

export function Globe({
  className,
  config = GLOBE_CONFIG,
}) {
  let phi = 0;
  let width = 0;
  const canvasRef = useRef(null);
  const pointerInteracting = useRef(null);
  const pointerInteractionMovement = useRef(0);
  const [r, setR] = useState(0);

  const updatePointerInteraction = (value) => {
    pointerInteracting.current = value;
    if (canvasRef.current) {
      canvasRef.current.style.cursor = value ? "grabbing" : "grab";
    }
  };

  const updateMovement = (clientX) => {
    if (pointerInteracting.current !== null) {
      const delta = clientX - pointerInteracting.current;
      pointerInteractionMovement.current = delta;
      setR(delta / 200);
    }
  };

  const onRender = useCallback(
    (state) => {
      if (!pointerInteracting.current) phi += 0.005;
      state.phi = phi + r;
      state.width = width * 2;
      state.height = width * 2;
    },
    [r],
  );

  const onResize = () => {
    if (canvasRef.current) {
      width = canvasRef.current.offsetWidth;
    }
  };

  useEffect(() => {
    window.addEventListener("resize", onResize);
    onResize();

    const globe = createGlobe(canvasRef.current, {
      ...config,
      width: width * 2,
      height: width * 2,
      onRender,
    });

    setTimeout(() => (canvasRef.current.style.opacity = "1"));
    return () => globe.destroy();
  }, []);

  return (
    <div
      className={cn(
        "absolute inset-0 mx-auto aspect-[1/1] w-full max-w-[600px]",
        className,
      )}
    >
      <canvas
        className={cn(
          "size-full opacity-0 transition-opacity duration-500 [contain:layout_paint_size]",
        )}
        ref={canvasRef}
        onPointerDown={(e) =>
          updatePointerInteraction(
            e.clientX - pointerInteractionMovement.current,
          )
        }
        onPointerUp={() => updatePointerInteraction(null)}
        onPointerOut={() => updatePointerInteraction(null)}
        onMouseMove={(e) => updateMovement(e.clientX)}
        onTouchMove={(e) =>
          e.touches[0] && updateMovement(e.touches[0].clientX)
        }
      />
    </div>
  );
}
