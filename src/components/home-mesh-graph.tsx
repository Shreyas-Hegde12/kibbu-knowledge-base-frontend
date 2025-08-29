"use client"
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, PanInfo } from "framer-motion";
import Image from "next/image";

// Define a type for a point in the graph
type Point = { x: number; y: number };

// Usage: <MeshGraph className="h-[420px] w-full" />
export default function MeshGraph({ className = "h-[550px] w-full" }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ w: number; h: number }>({ w: 800, h: 550 });

  const edges: [number, number][] = useMemo(() => [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [0, 2], [1, 3], [2, 4]
  ], []);

  const icons: string[] = ["/pdfs.png", "/youtube.png", "/gdocs.png", "/slack.png", "/gdrive.png"];

  const initial: Point[] = useMemo(() => [...Array(5)].map((_, i) => {
    const angle = (i / 5) * Math.PI * 2 - Math.PI / 2;
    const r = 0.36;
    return { x: 0.5 + r * Math.cos(angle), y: 0.5 + r * Math.sin(angle) };
  }), []);

  const [points, setPoints] = useState<Point[]>(initial);
  const [targets, setTargets] = useState<Point[]>(initial);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ w: Math.max(320, width), h: Math.max(260, height) });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTargets(prev => prev.map(p => ({
        x: clamp01(p.x + randBetween(-0.05, 0.05)),
        y: clamp01(p.y + randBetween(-0.05, 0.05))
      })));
    }, 2000); // new target every 2s
    return () => clearInterval(interval);
  }, []);

  function clamp01(v: number): number {
    return Math.min(0.92, Math.max(0.08, v));
  }

  function randBetween(a: number, b: number): number {
    return a + Math.random() * (b - a);
  }

  const toPx = (p: Point): Point => ({ x: p.x * size.w, y: p.y * size.h });

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <svg className="absolute inset-0 h-full w-full" viewBox={`0 0 ${size.w} ${size.h}`}>
        {edges.map((e, idx) => {
          const p1 = toPx(points[e[0]]);
          const p2 = toPx(points[e[1]]);
          return (
            <line
              key={`edge-${idx}`}
              x1={p1.x}
              y1={p1.y}
              x2={p2.x}
              y2={p2.y}
              strokeWidth={1}
              stroke="gray"
            />
          );
        })}
      </svg>

      {points.map((p, i) => (
        <motion.div
          key={`icon-${i}`}
          animate={{
            x: toPx(targets[i]).x,
            y: toPx(targets[i]).y
          }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className="absolute"
          style={{ transform: 'translate(-50%, -50%)' }}
          onUpdate={(latest) => {
            setPoints(prev => {
              const newPoints = [...prev];
              newPoints[i] = { x: (latest.x as number) / size.w, y: (latest.y as number) / size.h };
              return newPoints;
            });
          }}
        >
          <Image src={icons[i]} alt={`Node ${i + 1}`} width={60} height={60} className="w-0 md:w-[8vw] max-w-[65px]"/>
        </motion.div>
      ))}
    </div>
  );
}