import { Variants } from "framer-motion";

export const FADE_TO_SHOW_CIRCLE_ANIMATION = {
  initial: { opacity: 0 },
  final: { opacity: 0.3 },
};

export const DEFAULT_ANIMATION: Variants = {
  initial: { opacity: 0, y: -50 },
  final: { opacity: 1, y: 0 },
};

export const DEFAULT_TRANSITION = {
  duration: 0.5,
};

export const DEFAULT_VIEWPORT = {
  once: true,
};

export const DIRECTION_VARIANTS: {
  FROM_LEFT: Variants;
  FROM_RIGHT: Variants;
  FROM_BOTTOM: Variants;
  FROM_TOP: Variants;
  Z_ROTATE: Variants;
} = {
  FROM_LEFT: {
    initial: { opacity: 0, x: -100 },
    final: { opacity: 1, x: 0 },
  },
  FROM_RIGHT: {
    initial: { opacity: 0, x: 100 },
    final: { opacity: 1, x: 0 },
  },
  FROM_BOTTOM: {
    initial: { opacity: 0, y: 100 },
    final: { opacity: 1, y: 0 },
  },
  FROM_TOP: {
    initial: { opacity: 0, y: -100 },
    final: { opacity: 1, y: 0 },
  },
  Z_ROTATE: {
    initial: { opacity: 0, rotateZ: 90 },
    final: { opacity: 1, rotateZ: 0 },
  },
};

export const DIRECTION_VARIANTS_KEY_FEATURES: {
  FROM_LEFT: any;
  FROM_RIGHT: any;
  FROM_BOTTOM: any;
  FROM_TOP: any;
  Z_ROTATE: any;
} = {
  FROM_LEFT: {
    opacity: [0, 1],
    transform: ["translateX(-100px)", "translateX(0px)"],
  },
  FROM_RIGHT: {
    opacity: [0, 1],
    transform: ["translateX(100px)", "translateX(0px)"],
  },
  FROM_BOTTOM: {
    opacity: [0, 1],
    transform: ["translateY(100px)", "translateY(0px)"],
  },
  FROM_TOP: {
    opacity: [0, 1],
    transform: ["translateY(-100px)", "translateY(0px)"],
  },
  Z_ROTATE: {
    opacity: [0, 1],
    transform: ["rotateZ(90deg)", "rotateZ(0deg)"],
  },
};
