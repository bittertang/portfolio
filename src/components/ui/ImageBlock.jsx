import { useEffect, useRef, useState } from "react";

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Plays muted on a loop, with a pause/play button in the top right corner.
// Starts paused for visitors who prefer reduced motion.
function VideoPlayer({ src, alt, poster, className }) {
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
    <div className="relative w-full">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        aria-label={alt}
        muted
        loop
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className={className}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause video" : "Play video"}
        className="focus-ring-inset absolute top-space-12 right-space-12 flex size-space-32 items-center justify-center border border-border bg-bg text-text-heading"
      >
        <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className="size-space-16">
          {playing ? <path d="M4 3h3v10H4zM9 3h3v10H9z" /> : <path d="M4 2.5v11l9-5.5z" />}
        </svg>
      </button>
    </div>
  );
}

// An image, a video, or (with neither) a gray placeholder, plus an optional
// label underneath. Media keeps its own proportions; set `framed` to fit it
// inside a gray backdrop instead, e.g. for screenshots.
export default function ImageBlock({ image, video, poster, alt = "", label, framed = false }) {
  const mediaClass = framed ? "aspect-image-block w-full bg-border object-contain" : "h-auto w-full";

  let media = <div className="aspect-image-block w-full bg-border" />;
  if (video) media = <VideoPlayer src={video} alt={alt} poster={poster} className={mediaClass} />;
  else if (image) media = <img src={image} alt={alt} className={mediaClass} />;

  return (
    <figure className="flex w-full flex-col gap-space-12">
      {media}
      {label && <figcaption className="type-eyebrow text-text-body">{label}</figcaption>}
    </figure>
  );
}
