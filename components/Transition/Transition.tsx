"use client";

import React, { forwardRef, ForwardedRef, ReactNode } from "react";
import { motion, MotionProps } from "framer-motion";
import {
  DEFAULT_ANIMATION,
  DEFAULT_TRANSITION,
  DEFAULT_VIEWPORT,
} from "utils/animation";

interface TransitionProps {
  children?: ReactNode;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
}

const TransitionComponent: React.ForwardRefRenderFunction<
  HTMLDivElement,
  TransitionProps & MotionProps
> = ({ children, transition, ...rest }, ref: ForwardedRef<HTMLDivElement>) => (
  <motion.div
    ref={ref}
    variants={DEFAULT_ANIMATION}
    initial="initial"
    whileInView="final"
    whileHover="hover"
    exit="initial"
    transition={{ ...DEFAULT_TRANSITION, ...transition }}
    viewport={DEFAULT_VIEWPORT}
    {...rest}
  >
    {children}
  </motion.div>
);

export const Transition = forwardRef(TransitionComponent);
