import { cubicBezier, Variants } from "framer-motion";

/**
 * Parent container that orchestrates child animations.
 * Used to trigger entrance of multiple children with a delay and sequence.
 */
export const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.4,
    },
  },
};

/**
 * Standard item animation designed to work with staggered containers.
 */
export const itemVariants = {
  hidden: {
    y: 50,
    opacity: 0,
  },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 1.3,
      ease: cubicBezier(0.22, 1, 0.36, 1),
    },
  },
};

/**
 * High-end entrance animation that combines fading, sliding, and a blur-to-clear effect.
 */
export const ultraSmoothFadeUp = {
  hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 1.2,
      ease: cubicBezier(0.22, 1, 0.36, 1),
    },
  },
};

/**
 * Subtle reveal effect that slides an element down from a short distance.
 * Commonly used for navigation menus or tooltips.
 */
export const revealDown = {
  hidden: {
    opacity: 0,
    y: -10,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

/**
 * A lightweight container variant purely for controlling the timing
 * of multiple children animations.
 */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

/**
 * Dynamic animation that uses a custom 'index' to calculate delay.
 * Useful for lists where you want items to fade down one after another.
 */
export const fadeInDownByIndex: Variants = {
  hidden: {
    opacity: 0,
    y: -30,
  },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: index * 0.12,
      duration: 0.4,
      ease: "easeOut",
    },
  }),
};

/**
 * Entrance animation that grows an element from zero scale to full size.
 * Ideal for icons, buttons, or modal pop-ups.
 */
export const scaleFadeIn: Variants = {
  hidden: {
    scale: 0,
    opacity: 0,
  },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      scale: {
        duration: 0.45,
        ease: "easeOut",
      },
      opacity: {
        duration: 0.45,
        ease: "easeOut",
      },
    },
  },
};

/**
 * Dynamic width expansion.
 */
export const expandWidth: Variants = {
  hidden: {
    width: 0,
    opacity: 0,
  },
  visible: (width: number | string) => ({
    width: width,
    opacity: 1,
    transition: {
      duration: 0.45,
      ease: "easeOut",
    },
  }),
};

/**
 * Specific animation for text blocks.
 */
export const textSlideUp: Variants = {
  hidden: {
    y: "20px",
    opacity: 0,
  },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      delay: 0.4,
      ease: "easeOut",
    },
  },
};

/**
 * Animates an element by sliding it from left (-40px) to its original position.
 */
export const slideInLeft: Variants = {
  hidden: {
    opacity: 0,
    x: -40,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      delay: 0.4,
      ease: [0.25, 1, 0.5, 1],
    },
  },
};
