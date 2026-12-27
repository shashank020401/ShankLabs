
/**
 * ShankLabs — Motion Design Tokens
 *
 * Duration values are expressed in seconds.
 * Keep synchronized with src/styles/tokens.css.
 */

export const MOTION_DURATION = {
  instant: 0,
  fast: 0.15,
  normal: 0.25,
  slow: 0.4,
  enter: 0.6,
  complex: 0.8,
} as const;

export const MOTION_EASING = {
  premium: [0.16, 1, 0.3, 1],
  standard: [0.2, 0, 0, 1],
  enter: [0, 0, 0.2, 1],
  exit: [0.4, 0, 1, 1],
} as const;

export const MOTION_SCALE = {
  hover: 1.03,
  press: 0.97,
} as const;

export const MOTION_DISTANCE = {
  small: 8,
  medium: 16,
  large: 24,
  extraLarge: 40,
  hoverLift: -4,
} as const;

export const MOTION_STAGGER = {
  fast: 0.04,
  normal: 0.06,
  slow: 0.1,
} as const;

export const MOTION_SPRING = {
  gentle: {
    type: "spring",
    stiffness: 120,
    damping: 20,
    mass: 1,
  },

  responsive: {
    type: "spring",
    stiffness: 300,
    damping: 25,
    mass: 0.8,
  },

  snappy: {
    type: "spring",
    stiffness: 400,
    damping: 30,
    mass: 0.7,
  },
} as const;

export const MOTION_TRANSITION = {
  fast: {
    duration: MOTION_DURATION.fast,
    ease: MOTION_EASING.premium,
  },

  normal: {
    duration: MOTION_DURATION.normal,
    ease: MOTION_EASING.premium,
  },

  slow: {
    duration: MOTION_DURATION.slow,
    ease: MOTION_EASING.premium,
  },

  enter: {
    duration: MOTION_DURATION.enter,
    ease: MOTION_EASING.premium,
  },
} as const;
