"use client";

import { useEffect, useRef, useState } from "react";
import { MorphingCanvas } from "./MorphingCanvas";
import { Switcher } from "./Switcher";
import { getSequencePaths, SWITCHER_ITEMS } from "@/lib/morphing/constants";
import { preloadImages } from "@/lib/morphing/image-sequence";
import { calculateShortestPath } from "@/lib/morphing/math";

export function MorphingDemo() {
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [progress, setProgress] = useState(1);
  const [displayProgress, setDisplayProgress] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  const animationRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const startValueRef = useRef(1);
  const targetValueRef = useRef(1);

  useEffect(() => {
    let mounted = true;

    async function load() {
      try {
        const loadedImages = await preloadImages(getSequencePaths());
        if (!mounted) return;
        setImages(loadedImages);
        setIsLoading(false);
      } catch (error) {
        console.error(error);
      }
    }

    load();

    return () => {
      mounted = false;
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  const animateTo = (target: number) => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }

    startTimeRef.current = null;
    startValueRef.current = progress;
    targetValueRef.current = target;

    const duration = 1200;

    const step = (timestamp: number) => {
      if (startTimeRef.current === null) {
        startTimeRef.current = timestamp;
      }

      const elapsed = timestamp - startTimeRef.current;
      const t = Math.min(elapsed / duration, 1);

      const eased = 1 - Math.pow(1 - t, 3);
      const diff = calculateShortestPath(
        startValueRef.current,
        targetValueRef.current,
      );

      let nextValue = startValueRef.current + diff * eased;

      if (nextValue > 5) nextValue -= 5;
      if (nextValue < 1) nextValue += 5;

      setProgress(nextValue);
      setDisplayProgress(nextValue);

      if (t < 1) {
        animationRef.current = requestAnimationFrame(step);
      } else {
        setProgress(targetValueRef.current);
        setDisplayProgress(targetValueRef.current);
        animationRef.current = null;
        startTimeRef.current = null;
      }
    };

    animationRef.current = requestAnimationFrame(step);
  };

  return (
    <main className={isLoading ? "loading" : ""}>
      <section className="content">
        <Switcher
          progress={displayProgress}
          items={SWITCHER_ITEMS}
          onSelect={animateTo}
        />
        <MorphingCanvas images={images} progress={progress} />
      </section>
    </main>
  );
}