import { useEffect, useRef } from "react";

// An image or video enlarged to fill the window. Render it to open it. Clicking
// anywhere, the Close button or the Escape key closes it and calls `onClose`.
// Videos get the browser's own controls, so clicking on one doesn't close it.
// Used by ImageBlock.
export default function MediaDialog({ image, video, poster, alt = "", onClose }) {
  const ref = useRef(null);

  // showModal keeps keyboard focus inside, and puts it back on the image after.
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
    document.documentElement.classList.add("overflow-hidden");
    return () => document.documentElement.classList.remove("overflow-hidden");
  }, []);

  const close = () => ref.current.close();

  return (
    <dialog
      ref={ref}
      aria-label={alt || "Enlarged image"}
      onClose={onClose}
      onClick={(e) => {
        if (!e.target.closest("button, video")) close();
      }}
      className="m-0 h-dvh max-h-none w-dvw max-w-none flex-col gap-space-12 bg-bg p-margin-mobile open:flex motion-safe:animate-backdrop-in"
    >
      <button
        type="button"
        onClick={close}
        className="focus-ring self-end type-body-small text-text-body transition-colors hover:text-text-heading"
      >
        Close
      </button>
      <div className="flex min-h-0 flex-1 items-center justify-center p-space-40">
        {video ? (
          <video
            src={video}
            poster={poster}
            aria-label={alt || undefined}
            autoPlay={!window.matchMedia("(prefers-reduced-motion: reduce)").matches}
            controls
            muted
            loop
            playsInline
            className="focus-ring max-h-full max-w-full"
          />
        ) : (
          <img src={image} alt={alt} className="max-h-full max-w-full" />
        )}
      </div>
    </dialog>
  );
}
