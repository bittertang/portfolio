import { useState } from "react";
import MediaDialog from "./MediaDialog";
import VideoPlayer from "./VideoPlayer";

// An image, a video, or (with neither) a gray placeholder, plus an optional
// label underneath. Media keeps its own proportions; set `framed` to fit it
// inside a gray backdrop instead, e.g. for screenshots.
//
// Images and videos lighten on hover, and clicking one enlarges it. That starts
// at `md`, since on phones they already fill the width of the screen.
export default function ImageBlock({ image, video, poster, alt = "", label, framed = false }) {
  const [enlarged, setEnlarged] = useState(false);
  const mediaClass = framed ? "aspect-image-block w-full bg-border object-contain" : "h-auto w-full";
  const buttonProps = {
    type: "button",
    onClick: () => setEnlarged(true),
    "aria-haspopup": "dialog",
    "aria-label": `Enlarge ${video ? "video" : "image"}: ${alt || label || "untitled"}`,
  };

  let media = <div className="aspect-image-block w-full bg-border" />;
  if (video) {
    media = (
      <VideoPlayer
        src={video}
        alt={alt}
        poster={poster}
        videoClassName={`${mediaClass} transition-opacity md:group-hover/video:opacity-80`}
      >
        <button {...buttonProps} className="focus-ring absolute inset-0 hidden md:block" />
      </VideoPlayer>
    );
  } else if (image) {
    media = (
      <>
        <img src={image} alt={alt} className={`${mediaClass} md:hidden`} />
        <button {...buttonProps} className="focus-ring hidden w-full transition-opacity hover:opacity-80 md:block">
          <img src={image} alt={alt} className={mediaClass} />
        </button>
      </>
    );
  }

  return (
    <figure className="flex w-full flex-col gap-space-12">
      {media}
      {label && <figcaption className="type-eyebrow text-text-body">{label}</figcaption>}
      {enlarged && (
        <MediaDialog image={image} video={video} poster={poster} alt={alt} onClose={() => setEnlarged(false)} />
      )}
    </figure>
  );
}
