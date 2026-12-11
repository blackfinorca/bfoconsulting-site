import React, { useRef } from 'react';
import {
  motion,
  MotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

/** Thin progress line across the top of the page. */
export function ScrollBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 inset-x-0 h-[3px] bg-link origin-left z-30"
      aria-hidden
    />
  );
}

/** Hero word that zooms toward the viewer and fades as you scroll past. */
export function HeroZoom({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 2.2]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -120]);
  if (reduce) return <div ref={ref}>{children}</div>;
  return (
    <div ref={ref}>
      <motion.div style={{ scale, opacity, y, transformOrigin: 'left bottom' }}>{children}</motion.div>
    </div>
  );
}

/** Big outlined headline that slides sideways as it crosses the screen. */
export function Marquee({ text, direction = 1 }: { text: string; direction?: 1 | -1 }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 1], direction === 1 ? ['0%', '-35%'] : ['-35%', '0%']);
  const item = `${text}  ✺  `;
  return (
    <div ref={ref} className="overflow-hidden py-10 select-none" aria-hidden>
      <motion.div
        style={reduce ? undefined : { x }}
        className="whitespace-nowrap text-[14vw] leading-none font-light tracking-[-0.05em]"
      >
        {item.repeat(6)}
      </motion.div>
    </div>
  );
}

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.28em]">
      {word}
    </motion.span>
  );
}

/** Words light up one by one as the paragraph scrolls through the middle of the screen. */
export function ScrubText({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  // Japanese has no spaces: split per character instead.
  const words = /\s/.test(text) ? text.split(/\s+/) : Array.from(text);
  if (reduce) return <p className={className}>{text}</p>;
  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => {
        const start = i / words.length;
        const end = Math.min(1, start + 1.5 / words.length);
        return <Word key={i} word={w} range={[start, end]} progress={scrollYProgress} />;
      })}
    </p>
  );
}
