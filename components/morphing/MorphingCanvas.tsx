"use client";

import { useEffect, useRef } from "react";
import { CANVAS_SIZE } from "@/lib/morphing/constants";

type MorphingCanvasProps = {
  images: HTMLImageElement[];
  progress: number;
};

function normalize(value: number, min: number, max: number) {
  return Math.max(0, Math.min(1, (value - min) / (max - min)));
}

export function MorphingCanvas({
  images,
  progress,
}: MorphingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressRef = useRef(progress);
  const frameRef = useRef<number | null>(null);
  const currentIndexRef = useRef<number>(-1);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || images.length === 0) return;

    canvas.width = CANVAS_SIZE;
    canvas.height = CANVAS_SIZE;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const render = () => {
      const index = Math.round(
        normalize(progressRef.current, 1, 6) * (images.length - 1),
      );

      if (index !== currentIndexRef.current) {
        currentIndexRef.current = index;
        const image = images[index];

        if (image) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
        }
      }

      frameRef.current = requestAnimationFrame(render);
    };

    frameRef.current = requestAnimationFrame(render);

    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [images]);

  return (
    <div className="canvas-wrapper">
      <canvas ref={canvasRef} />
    </div>
  );
}