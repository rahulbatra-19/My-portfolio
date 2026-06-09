"use client";
import { useEffect, useState } from "react";

const BlurBackgroundCircles = () => {
  const [circleCount, setCircleCount] = useState(0);
  const DISTANCE = 400;

  useEffect(() => {
    const updateCircleCount = () => {
      const pageHeight = document.body.scrollHeight;
      const count = Math.ceil(pageHeight / DISTANCE);
      setCircleCount(count);
    };

    updateCircleCount();
    window.addEventListener("resize", updateCircleCount);
    return () => window.removeEventListener("resize", updateCircleCount);
  }, []);

  return (
    <>
      {Array.from({ length: circleCount }).map((_, i) => (
        <div
          key={i}
          className="fixed top-0 left-0 w-full h-full pointer-events-none z-[-1]"
        >
          {i % 2 === 0 ? (
            // Blue circle on even rows (left)
            <div
              className="absolute w-48 h-48 bg-primary rounded-full blur-3xl opacity-40"
              style={{ top: `${i * DISTANCE}px`, left: "-4rem" }}
            />
          ) : (
            // Grey circle on odd rows (right)
            <div
              className="absolute w-48 h-48 bg-dark rounded-full blur-3xl opacity-30"
              style={{ top: `${i * DISTANCE}px`, right: "-4rem" }}
            />
          )}
        </div>
      ))}
    </>
  );
};

export default BlurBackgroundCircles;
