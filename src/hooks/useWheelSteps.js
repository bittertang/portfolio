import { useEffect, useRef } from "react";

const STEP_DISTANCE = 30; // px of scrolling that counts as a deliberate move
const QUIET_MS = 120; // no wheel events for this long means the gesture ended
const NEW_SWIPE_MS = 350; // soonest a second swipe can interrupt the first

// Turns scrolling (mouse wheel or trackpad) into single steps: calls
// `onStep(1)` for down and `onStep(-1)` for up, once per scroll gesture.
//
// A trackpad keeps sending wheel events, fading out, for a second or so after
// a swipe. Those are ignored until they stop, or until they speed up again,
// which means a new swipe. Only runs while `query` (a media query) matches.
export function useWheelSteps(onStep, query) {
  const onStepRef = useRef(onStep);
  useEffect(() => {
    onStepRef.current = onStep;
  });

  useEffect(() => {
    const media = window.matchMedia(query);
    let distance = 0;
    let stepped = false;
    let steppedAt = 0;
    let lastAt = 0;
    let lastSize = 0;

    const onWheel = (e) => {
      // Leave pinch-zoom and sideways swipes (browser back) alone.
      if (!media.matches || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

      // Some browsers report lines rather than pixels.
      const delta = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
      const size = Math.abs(delta);
      const now = performance.now();

      const quiet = now - lastAt > QUIET_MS;
      const newSwipe = stepped && now - steppedAt > NEW_SWIPE_MS && size > lastSize * 1.5 && size > 10;
      if (quiet || newSwipe) {
        distance = 0;
        stepped = false;
      }
      lastAt = now;
      lastSize = size;
      if (stepped) return;

      distance += delta;
      if (Math.abs(distance) < STEP_DISTANCE) return;
      stepped = true;
      steppedAt = now;
      onStepRef.current(Math.sign(distance));
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    return () => window.removeEventListener("wheel", onWheel);
  }, [query]);
}
