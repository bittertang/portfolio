import VideoPlayer from "./VideoPlayer";

// An image, a video, or (with neither) a gray placeholder, plus an optional
// label underneath. Media keeps its own proportions; set `framed` to fit it
// inside a gray backdrop instead, e.g. for screenshots.
export default function ImageBlock({ image, video, poster, alt = "", label, framed = false }) {
  const mediaClass = framed ? "aspect-image-block w-full bg-border object-contain" : "h-auto w-full";

  let media = <div className="aspect-image-block w-full bg-border" />;
  if (video) media = <VideoPlayer src={video} alt={alt} poster={poster} videoClassName={mediaClass} />;
  else if (image) media = <img src={image} alt={alt} className={mediaClass} />;

  return (
    <figure className="flex w-full flex-col gap-space-12">
      {media}
      {label && <figcaption className="type-eyebrow text-text-body">{label}</figcaption>}
    </figure>
  );
}
