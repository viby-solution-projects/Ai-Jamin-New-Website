"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

/**
 * Standard cubic-bezier easing curves for modern, high-end motion design
 */
export const transitions = {
  smooth: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  spring: { type: "spring", stiffness: 380, damping: 28 },
  gentle: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] },
  bounce: { type: "spring", stiffness: 400, damping: 15 },
  stagger: 0.08,
};

/**
 * FadeIn Component
 * Fades in and slides in from a given direction when in view
 */
export function FadeIn({
  children,
  className = "",
  direction = "up", // 'up' | 'down' | 'left' | 'right' | 'none'
  delay = 0,
  duration = 0.6,
  distance = 24,
  viewportOnce = true,
  amount = 0.01,
  ...props
}) {
  const prefersReduced = useReducedMotion();

  const getInitialPosition = () => {
    if (prefersReduced) return { x: 0, y: 0 };
    switch (direction) {
      case "up":
        return { x: 0, y: distance };
      case "down":
        return { x: 0, y: -distance };
      case "left":
        return { x: distance, y: 0 };
      case "right":
        return { x: -distance, y: 0 };
      case "none":
      default:
        return { x: 0, y: 0 };
    }
  };

  const initial = {
    opacity: 0,
    ...getInitialPosition(),
  };

  return (
    <motion.div
      initial={initial}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        transition: {
          duration: prefersReduced ? 0.2 : duration,
          delay,
          ease: [0.16, 1, 0.3, 1],
        },
      }}
      viewport={{ once: viewportOnce, amount }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/**
 * ScaleIn Component
 * Reveals with scale + opacity
 */
export function ScaleIn({
  children,
  className = "",
  delay = 0,
  duration = 0.5,
  initialScale = 0.92,
  viewportOnce = true,
  ...props
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, scale: prefersReduced ? 1 : initialScale }}
      whileInView={{
        opacity: 1,
        scale: 1,
        transition: {
          duration: prefersReduced ? 0.2 : duration,
          delay,
          ease: [0.16, 1, 0.3, 1],
        },
      }}
      viewport={{ once: viewportOnce, amount: 0.01 }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/**
 * StaggerContainer Component
 * Orchestrates staggered children animations
 */
export function StaggerContainer({
  children,
  className = "",
  staggerDelay = 0.08,
  delayChildren = 0.1,
  viewportOnce = true,
  amount = 0.01,
  ...props
}) {
  const prefersReduced = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReduced ? 0 : staggerDelay,
        delayChildren: prefersReduced ? 0 : delayChildren,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: viewportOnce, amount }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/**
 * StaggerItem Component
 * Single child inside a StaggerContainer
 */
export function StaggerItem({
  children,
  className = "",
  direction = "up",
  distance = 20,
  ...props
}) {
  const prefersReduced = useReducedMotion();

  const getY = () => {
    if (prefersReduced) return 0;
    if (direction === "up") return distance;
    if (direction === "down") return -distance;
    return 0;
  };

  const getX = () => {
    if (prefersReduced) return 0;
    if (direction === "left") return distance;
    if (direction === "right") return -distance;
    return 0;
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: getY(),
      x: getX(),
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: {
        duration: prefersReduced ? 0.2 : 0.55,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <motion.div variants={itemVariants} className={className} {...props}>
      {children}
    </motion.div>
  );
}

/**
 * MotionCard Component
 * Wraps interactive cards with subtle elevation, hover lift and press effect
 */
export function MotionCard({
  children,
  className = "",
  hoverLift = 6,
  whileTapScale = 0.985,
  ...props
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      whileHover={
        prefersReduced
          ? {}
          : {
              y: -hoverLift,
              transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] },
            }
      }
      whileTap={
        prefersReduced
          ? {}
          : {
              scale: whileTapScale,
              transition: { duration: 0.15 },
            }
      }
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/**
 * MotionButton Component
 * Premium button tactile feel with hover scale and click press
 */
export function MotionButton({
  children,
  className = "",
  whileHoverScale = 1.025,
  whileTapScale = 0.96,
  ...props
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.button
      whileHover={prefersReduced ? {} : { scale: whileHoverScale }}
      whileTap={prefersReduced ? {} : { scale: whileTapScale }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className={className}
      {...props}
    >
      {children}
    </motion.button>
  );
}

/**
 * Floating Component
 * Gentle idle floating animation for decorative badges, sparkles, pins
 */
export function Floating({
  children,
  className = "",
  distance = 6,
  duration = 3,
  delay = 0,
  ...props
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      animate={{
        y: [-distance / 2, distance / 2, -distance / 2],
      }}
      transition={{
        duration,
        repeat: Infinity,
        repeatType: "loop",
        ease: "easeInOut",
        delay,
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/**
 * AnimatedCounter Component
 * Smoothly animates numbers when entering the viewport
 */
export function AnimatedCounter({ value, duration = 1.6, suffix = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [displayValue, setDisplayValue] = useState(0);

  // Extract numeric part from string if present (e.g. "500" from "500+")
  const numericMatch = String(value).match(/\d+/);
  const targetNumber = numericMatch ? parseInt(numericMatch[0], 10) : 0;
  const nonNumericSuffix = String(value).replace(/\d+/, "") + suffix;

  useEffect(() => {
    if (!isInView || targetNumber === 0) return;

    let start = 0;
    const startTime = performance.now();
    const durationMs = duration * 1000;

    const updateCounter = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // Ease out cubic
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(easedProgress * targetNumber);

      setDisplayValue(current);

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        setDisplayValue(targetNumber);
      }
    };

    requestAnimationFrame(updateCounter);
  }, [isInView, targetNumber, duration]);

  return (
    <span ref={ref} className="inline-block tabular-nums">
      {targetNumber === 0 ? value : `${displayValue}${nonNumericSuffix}`}
    </span>
  );
}
