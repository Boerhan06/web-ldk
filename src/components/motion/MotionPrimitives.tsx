"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type HTMLMotionProps,
} from "framer-motion";

export const snappySpring = {
  type: "spring" as const,
  stiffness: 420,
  damping: 32,
  mass: 0.8,
};

export const smoothEase = [0.22, 1, 0.36, 1] as const;

export const fadeTransition = {
  duration: 0.25,
  ease: smoothEase,
};

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 420,
    damping: 36,
    mass: 0.6,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="h-[2.5px] w-full origin-left bg-gradient-to-r from-[#FFB669] via-[#FF7C36] to-[#FF6600]"
    />
  );
}

interface RevealProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
  duration?: number;
}

export function Reveal({
  children,
  delay = 0,
  direction = "up",
  distance = 12,
  duration = 0.32,
  className = "",
  ...props
}: RevealProps) {
  const offset =
    direction === "up"
      ? { y: distance, x: 0 }
      : direction === "down"
      ? { y: -distance, x: 0 }
      : direction === "left"
      ? { x: distance, y: 0 }
      : direction === "right"
      ? { x: -distance, y: 0 }
      : { x: 0, y: 0 };

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration, delay, ease: smoothEase }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function MaskedHeadline({
  text,
  highlight,
  className = "",
}: {
  text: string;
  highlight?: string;
  className?: string;
}) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-bottom mr-[0.26em]"
        >
          <motion.span
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              duration: 0.34,
              delay: 0.04 * idx,
              ease: smoothEase,
            }}
            className="inline-block"
          >
            {word}
          </motion.span>
        </span>
      ))}
      {highlight && (
        <span className="inline-block overflow-hidden align-bottom">
          <motion.span
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              duration: 0.35,
              delay: 0.04 * words.length + 0.04,
              ease: smoothEase,
            }}
            className="relative inline-block text-[#FF6600]"
          >
            {highlight}
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: 0.35,
                delay: 0.04 * words.length + 0.14,
                ease: smoothEase,
              }}
              className="absolute -bottom-1 left-0 h-2 w-full origin-left rounded-full bg-[#FFB669]/50 -z-10"
            />
          </motion.span>
        </span>
      )}
    </span>
  );
}

export function InteractiveTiltCard({
  children,
  className = "",
  maxTilt = 8,
}: {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [maxTilt, -maxTilt]), {
    stiffness: 320,
    damping: 28,
    mass: 0.8,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-maxTilt, maxTilt]), {
    stiffness: 320,
    damping: 28,
    mass: 0.8,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div style={{ perspective: 1100 }} className={className}>
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

export function ParallaxLayer({
  children,
  offset = 24,
  className = "",
}: {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);
  const smoothY = useSpring(y, { stiffness: 200, damping: 28, mass: 0.8 });

  return (
    <motion.div ref={ref} style={{ y: smoothY }} className={className}>
      {children}
    </motion.div>
  );
}

export function SlidingTabs<T extends string>({
  tabs,
  active,
  onChange,
  layoutId,
  className = "",
}: {
  tabs: { key: T; label: string; icon?: React.ReactNode }[];
  active: T;
  onChange: (key: T) => void;
  layoutId: string;
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap gap-1.5 ${className}`} role="tablist">
      {tabs.map((tab) => {
        const isActive = active === tab.key;
        return (
          <motion.button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={isActive}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            transition={snappySpring}
            onClick={() => onChange(tab.key)}
            className={`relative shrink-0 inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-colors ${
              isActive
                ? "text-[#2B1D14]"
                : "text-[#7A5C45] hover:text-[#2B1D14] bg-[#FFE3C7]/60 hover:bg-[#FFCC9F]/60"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={snappySpring}
                className="absolute inset-0 rounded-full bg-[#FF6600] shadow-xs -z-0"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              {tab.icon}
              {tab.label}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}

export function StaggerContainer({
  children,
  className = "",
  staggerDelay = 0.05,
}: {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 12 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.28, ease: smoothEase },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HoverCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -3, transition: snappySpring }}
      whileTap={{ scale: 0.985, transition: snappySpring }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function FloatingElement({
  children,
  className = "",
  yOffset = 8,
  duration = 5,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  yOffset?: number;
  duration?: number;
  delay?: number;
}) {
  return (
    <motion.div
      animate={{ y: [-yOffset / 2, yOffset / 2, -yOffset / 2] }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedCounter({
  value,
  suffix = "",
  className = "",
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const spring = useSpring(0, { mass: 0.8, stiffness: 80, damping: 20 });
  const display = useTransform(spring, (current) => Math.round(current).toString());
  const [text, setText] = useState("0");

  useEffect(() => {
    if (inView) spring.set(value);
  }, [inView, value, spring]);

  useEffect(() => {
    const unsub = display.on("change", (latest) => setText(latest));
    return () => unsub();
  }, [display]);

  return (
    <span ref={ref} className={className}>
      {text}
      {suffix}
    </span>
  );
}

export function PageHeroHeader({
  badge,
  title,
  highlight,
  description,
}: {
  badge: string;
  title: string;
  highlight: string;
  description: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-[#FFCC9F] bg-gradient-to-b from-[#FFE3C7]/60 via-[#FFE3C7]/25 to-white pt-6 pb-7 md:pt-16 md:pb-18">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: smoothEase }}
            className="text-[11px] md:text-xs font-bold uppercase tracking-wider text-[#7A5C45]"
          >
            {badge}
          </motion.div>
          <h1 className="mt-1.5 md:mt-3 text-2xl font-extrabold tracking-tight text-[#2B1D14] md:text-5xl leading-[1.15]">
            <MaskedHeadline text={title} highlight={highlight} />
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.12, ease: smoothEase }}
            className="mt-2 md:mt-4 text-xs md:text-lg text-[#7A5C45] leading-relaxed"
          >
            {description}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
