const standardEase = [0.2, 0.75, 0.25, 1]

/**
 * Create Motion-compatible reveal variants with an optional reduced-motion
 * mode. Pass the user's prefers-reduced-motion setting when consuming them.
 */
export function createAnimationVariants(prefersReducedMotion = false) {
  const transition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.45, ease: standardEase }
  const visibleState = { opacity: 1, y: 0, scale: 1 }
  const hiddenState = prefersReducedMotion
    ? visibleState
    : { opacity: 0, y: 0, scale: 1 }

  return {
    fadeIn: {
      hidden: hiddenState,
      visible: { ...visibleState, transition },
    },
    fadeUp: {
      hidden: prefersReducedMotion
        ? visibleState
        : { opacity: 0, y: 16, scale: 1 },
      visible: { ...visibleState, transition },
    },
    staggeredChildren: {
      hidden: prefersReducedMotion ? { opacity: 1 } : { opacity: 0 },
      visible: {
        opacity: 1,
        transition: prefersReducedMotion
          ? { staggerChildren: 0, delayChildren: 0 }
          : { staggerChildren: 0.08, delayChildren: 0.06 },
      },
    },
    scaleReveal: {
      hidden: prefersReducedMotion
        ? visibleState
        : { opacity: 0, y: 0, scale: 0.97 },
      visible: { ...visibleState, transition },
    },
  }
}

const defaultVariants = createAnimationVariants()

export const fadeInVariants = defaultVariants.fadeIn
export const fadeUpVariants = defaultVariants.fadeUp
export const staggeredChildrenVariants = defaultVariants.staggeredChildren
export const scaleRevealVariants = defaultVariants.scaleReveal
