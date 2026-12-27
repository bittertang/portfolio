import { useId } from "react";
import { Link } from "react-router-dom";
import BlurIn from "./BlurIn";
import VideoPlayer from "./VideoPlayer";

const FRAME_CLASS = "w-full md:aspect-auto md:h-full md:min-h-0";
// Both images lighten together when the card is hovered, since it's one link.
const FADE_CLASS = "bg-border transition-opacity group-hover:opacity-80";

// `aspect` is the shape used when the images are stacked.
function CardMedia({ media, to, aspect }) {
  const frameClass = `${FRAME_CLASS} ${aspect}`;

  if (!media) return <div className={`${frameClass} ${FADE_CLASS}`} />;
  if (media.video) {
    return (
      <VideoPlayer
        src={media.video}
        poster={media.poster}
        alt={media.alt}
        className={`${frameClass} z-10`}
        videoClassName={`absolute inset-0 size-full object-cover ${FADE_CLASS}`}
      >
        {/* Repeats the card's link, so the video can sit above that link and
            show its pause button on hover. */}
        <Link to={to} tabIndex={-1} aria-hidden="true" className="absolute inset-0" />
      </VideoPlayer>
    );
  }
  return <img src={media.src} alt={media.alt ?? ""} className={`${frameClass} ${FADE_CLASS} object-cover`} />;
}

// Home page project tile. The images sit side by side from `md` up and stack
// below it. `largeImage` and `smallImage` are { src, alt } for an image or
// { video, poster, alt } for a video; leave one out to get a gray placeholder.
// Pass an array of two as `smallImage` to split the right column in half.
//
// Side by side, the images are normally 484 tall at full size. Inside a
// container with a set height they shrink to fit it, cropping top and bottom.
// Stacked, each keeps its own shape, so a 344 x 484 small image shows in full.
//
// `revealDelay` (milliseconds) blurs the caption in on load.
//
// The link is laid over the card instead of wrapped around it, so a video's
// pause button can sit on top and be clicked without opening the project.
export default function ProjectCard({ to, title, meta, largeImage, smallImage, revealDelay }) {
  const captionId = useId();

  return (
    <article className="group relative flex min-h-0 w-full flex-col gap-space-12 md:gap-space-16">
      <div className="grid w-full gap-space-8 md:aspect-card-pair md:min-h-0 md:grid-cols-card md:grid-rows-1">
        <CardMedia media={largeImage} to={to} aspect="aspect-card-stacked" />
        {Array.isArray(smallImage) ? (
          <div className="grid gap-space-8 md:min-h-0 md:grid-rows-2">
            <CardMedia media={smallImage[0]} to={to} aspect="aspect-card-half" />
            <CardMedia media={smallImage[1]} to={to} aspect="aspect-card-half" />
          </div>
        ) : (
          <CardMedia media={smallImage} to={to} aspect="aspect-card-small" />
        )}
      </div>
      <BlurIn
        id={captionId}
        delay={revealDelay}
        className="flex w-full shrink-0 flex-col gap-space-4 type-caption text-text-body transition-colors group-hover:text-text-heading md:flex-row md:justify-between md:gap-gutter"
      >
        <p>{title}</p>
        {meta && <p className="md:shrink-0 md:text-right">{meta}</p>}
      </BlurIn>
      <Link to={to} aria-labelledby={captionId} className="focus-ring absolute inset-0" />
    </article>
  );
}
