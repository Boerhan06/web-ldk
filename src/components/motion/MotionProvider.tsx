"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { snappySpring } from "./MotionPrimitives";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={snappySpring}>
      {children}
    </MotionConfig>
  );
}
