import { useEffect, useState } from "react";

/**
 * Animates a numeric value from 0 to `target` over `duration` milliseconds.
 * Respects `prefers-reduced-motion` by jumping straight to the target value.
 *
 * @param {number} target - Final numeric value to animate toward.
 * @param {number} [duration=500] - Animation duration in milliseconds.
 * @returns {number} Current animated value.
 */
function useCountUp(target, duration = 500) {
  const numericTarget = Number.isFinite(Number(target)) ? Number(target) : 0;
  const [value, setValue] = useState(numericTarget);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (
      prefersReducedMotion ||
      typeof window === "undefined" ||
      typeof window.requestAnimationFrame !== "function" ||
      duration <= 0
    ) {
      setValue(numericTarget);
      return undefined;
    }

    let frameId = 0;
    let startTime = null;
    const startValue = 0;

    const step = (timestamp) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(startValue + (numericTarget - startValue) * eased);

      if (progress < 1) {
        frameId = window.requestAnimationFrame(step);
      } else {
        setValue(numericTarget);
      }
    };

    frameId = window.requestAnimationFrame(step);
    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [numericTarget, duration]);

  return value;
}

export default useCountUp;
