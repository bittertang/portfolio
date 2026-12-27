import { useEffect, useRef, useState } from "react";

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Plays muted on a loop, with a pause/play button in the top right corner that
// appears on hover or keyboard focus (always shown on touchscreens).
// Starts paused for visitors who prefer reduced motion. Used by ImageBlock and
// ProjectCard; `className` styles the frame and `videoClassName` the video.
// `children` sit between the video and the button.
export default function VideoPlayer({ src, alt, poster, className = "", videoClassName = "", children }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());

  useEffect(() => {
    if (prefersReducedMotion()) return;
    // Browsers can refuse to autoplay (e.g. in low power mode).
    videoRef.current.play().catch(() => setPlaying(!videoRef.current?.paused));
  }, [src]);

  const toggle = () => {
    const video = videoRef.current;
    if (video.paused) video.play().catch(() => setPlaying(false));
    else video.pause();
  };

  return (
    <div className={`group/video relative w-full ${className}`}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        aria-label={alt || undefined}
        muted
        loop
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className={videoClassName}
      />
      {children}
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause video" : "Play video"}
        className="focus-ring-inset absolute top-space-12 right-space-12 z-10 flex size-space-32 items-center justify-center border border-border bg-bg text-text-heading group-hover/video:opacity-100 focus-visible:opacity-100 [@media(hover:hover)]:opacity-0"
      >
        <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className="size-space-16">
          {playing ? <path d="M4 3h3v10H4zM9 3h3v10H9z" /> : <path d="M4 2.5v11l9-5.5z" />}
        </svg>
      </button>
    </div>
  );
}
