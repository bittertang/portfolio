import { Link } from "react-router-dom";

function CardImage({ image, className }) {
  if (!image) return <div className={`w-full bg-border ${className}`} />;
  return <img src={image.src} alt={image.alt ?? ""} className={`w-full bg-border object-cover ${className}`} />;
}

// Home page project tile. The images sit side by side from `md` up and stack
// below it. `largeImage` and `smallImage` are { src, alt }; leave one out to
// get a gray placeholder.
export default function ProjectCard({ to, title, meta, largeImage, smallImage }) {
  return (
    <Link to={to} className="focus-ring group flex w-full flex-col gap-space-12 md:gap-space-16">
      <div className="grid w-full gap-space-12 md:grid-cols-card md:gap-gutter">
        <CardImage image={largeImage} className="aspect-card-stacked md:aspect-card-large" />
        <CardImage image={smallImage} className="aspect-card-stacked md:aspect-card-small" />
      </div>
      <div className="flex w-full flex-col gap-space-4 type-caption text-text-body transition-colors group-hover:text-text-heading md:flex-row md:justify-between md:gap-gutter">
        <p>{title}</p>
        {meta && <p className="md:shrink-0 md:text-right">{meta}</p>}
      </div>
    </Link>
  );
}
