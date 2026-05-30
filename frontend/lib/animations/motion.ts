export const motionTokens = {
  duration: {
    fast: 0.18,
    base: 0.32,
    slow: 0.48,
    slower: 0.72,
  },
  easing: {
    standard: [0.22, 1, 0.36, 1] as const,
    entrance: [0.16, 1, 0.3, 1] as const,
  },
  offset: {
    base: 24,
    large: 40,
  },
};

export const fadeUpVariants = {
  hidden: {
    opacity: 0,
    y: motionTokens.offset.base,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};