// Shared Framer Motion animation variants for consistent premium feel

const easeOut = [0.22, 1, 0.36, 1] as [number, number, number, number];
const easeInOut = [0.65, 0, 0.35, 1] as [number, number, number, number];

export const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: easeOut },
};

export const fadeInDown = {
  initial: { opacity: 0, y: -30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: easeOut },
};

export const fadeInLeft = {
  initial: { opacity: 0, x: -50 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.7, ease: easeOut },
};

export const fadeInRight = {
  initial: { opacity: 0, x: 50 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.7, ease: easeOut },
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.85 },
  whileInView: { opacity: 1, scale: 1 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.6, ease: easeOut },
};

export const rotateIn = {
  initial: { opacity: 0, rotate: -5, scale: 0.9 },
  whileInView: { opacity: 1, rotate: 0, scale: 1 },
  viewport: { once: true },
  transition: { duration: 0.7, ease: easeOut },
};

export const blurIn = {
  initial: { opacity: 0, filter: "blur(10px)" },
  whileInView: { opacity: 1, filter: "blur(0px)" },
  viewport: { once: true },
  transition: { duration: 0.8, ease: easeOut },
};

export const heroTextReveal = {
  initial: { opacity: 0, y: 30, filter: "blur(4px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.8, ease: easeOut },
};

export const staggerContainer = {
  initial: {},
  whileInView: {},
  viewport: { once: true, margin: "-50px" },
};

export const staggerChildren = (stagger = 0.1) => ({
  initial: {},
  whileInView: { transition: { staggerChildren: stagger } },
  viewport: { once: true, margin: "-50px" },
});

export const staggerItem = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: easeOut },
};

export const slideInFromBottom = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.8, ease: easeInOut },
};

export const counterAnimation = {
  initial: { opacity: 0, scale: 0.5 },
  whileInView: { opacity: 1, scale: 1 },
  viewport: { once: true },
  transition: { duration: 0.5, ease: easeOut, type: "spring", stiffness: 200 },
};

// Utility to create delayed variants
export const withDelay = (variant: Record<string, unknown>, delay: number) => ({
  ...variant,
  transition: { ...(variant.transition as Record<string, unknown>), delay },
});
