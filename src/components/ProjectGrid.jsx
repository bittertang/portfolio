import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import { previewsEnabled } from "../lib/pageHandoff";

// The cards rise in from below the first time the home page loads, but not
// again when you come back to the Works tab.
let introPlayed = false;

// Exported so other pages (e.g. the linked-case-study cards on a case study
// page) can reuse the exact same card UI and hover animation as the home
// page. Passing `onClick` renders it as a button (e.g. to open a modal)
// instead of a Link.
export function ProjectTile({ project, className = "", style, imageHeight = "h-44", onClick }) {
  // A coming-soon project renders as a plain, non-clickable card.
  const soon = project.comingSoon;
  const Wrapper = soon ? "div" : onClick ? "button" : project.slug ? Link : "div";
  const wrapperProps = soon
    ? { "aria-disabled": true }
    : onClick
      ? { type: "button", onClick }
      : project.slug
        ? { to: `/work/${project.slug}` }
        : {};

  return (
    <Wrapper
      {...wrapperProps}
      style={style}
      className={`${soon ? "cursor-default" : "group"} flex w-full flex-col text-left ${className}`}
    >
      {/* No card around it — a thin grey outline with square corners sits on
          the cover only. Matches the Works grid (ProjectRow) so linked case
          studies read as the same visual family. */}
      <div className={`relative w-full overflow-hidden rounded-none border border-gray-200 transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:group-hover:scale-100 ${imageHeight}`}>
        {project.heroVideo ? (
          <video
            src={project.heroVideo}
            loop
            autoPlay
            muted
            playsInline
            className="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-80"
          />
        ) : project.heroImage ? (
          <img
            src={project.heroImage}
            alt={`${project.title} cover`}
            className="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-80"
          />
        ) : (
          <div className="relative h-full w-full bg-gray-100">
            <span className="absolute left-6 top-6 text-[10px] uppercase tracking-widest text-gray-400">
              [Cover image coming soon]
            </span>
          </div>
        )}
        {soon && (
          <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs text-gray-800 shadow-sm">
            Coming soon
          </span>
        )}
        {/* Tags slide up into view along the bottom of the image on hover. */}
        {project.tags && project.tags.length > 0 && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-2 flex-wrap gap-2 p-3 opacity-0 transition duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-white/95 px-3 py-1 text-xs text-gray-800 shadow-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-1.5 pb-2 pt-5">
        <h2 className="font-sans text-lg font-medium leading-snug text-balance text-gray-900 sm:text-xl">
          {project.title}
        </h2>
        <p className="text-sm text-gray-700">{project.tagline}</p>
      </div>
    </Wrapper>
  );
}

// Every card's cover is this same size — big, and matching across all three.
const IMAGE_HEIGHT = "h-80 sm:h-[26rem]";
// A slightly shorter frame for the half-width covers. Every cover in the
// Works grid fills its frame (object-cover), cropping where it must.
const COMPACT_IMAGE_HEIGHT = "h-72 sm:h-96";

// A single card in the two-column Works list: the cover media on top, a
// serif headline underneath it. Separate from `ProjectTile` above (which the
// linked-case-study cards still use) since the two live in very different
// layouts.
//
// With `onOpen`, a plain click opens the case study as a preview instead of
// navigating; it stays a real link so cmd/ctrl-click and middle-click still
// open the full page in a new tab.
function ProjectRow({ project, style, animateClass, onOpen }) {
  // `column-span: all` breaks a card out of the two-column flow to span the
  // full row — CSS multi-column's equivalent of a grid item spanning both
  // columns. No Tailwind utility for it, so it's set directly.
  const rowStyle = project.listFullWidth ? { ...style, columnSpan: "all" } : style;
  // Height follows the slot, not the project: the two side-by-side covers
  // share the shorter frame, and a full-width one gets the tall frame.
  const imageHeight = project.listFullWidth ? IMAGE_HEIGHT : COMPACT_IMAGE_HEIGHT;

  return (
    <Link
      to={`/work/${project.slug}`}
      onClick={(e) => {
        if (!onOpen || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        if (!previewsEnabled()) return;
        e.preventDefault();
        onOpen(project.slug);
      }}
      style={rowStyle}
      className={`group mb-10 flex break-inside-avoid flex-col ${animateClass}`}
    >
      {/* No card around it — a thin grey outline with square corners sits on
          the cover only. */}
      <div className={`relative w-full overflow-hidden rounded-none border border-gray-200 transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:group-hover:scale-100 ${imageHeight}`}>
        {project.heroVideo ? (
          <video
            src={project.heroVideo}
            loop
            autoPlay
            muted
            playsInline
            className="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-80"
          />
        ) : project.heroImage ? (
          <img
            src={project.heroImage}
            alt={`${project.title} cover`}
            className="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-80"
          />
        ) : (
          <div className="h-full w-full" aria-hidden="true" />
        )}
        {/* Tags slide up into view along the bottom of the image on hover. */}
        {project.tags && project.tags.length > 0 && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-2 flex-wrap gap-2 p-3 opacity-0 transition duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-white/95 px-3 py-1 text-xs text-gray-800 shadow-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-1.5 pb-2 pt-5">
        {project.listTitle ? (
          <>
            <h2 className="font-sans font-medium text-lg leading-snug text-balance text-gray-900 sm:text-xl">
              {project.listTitle}
            </h2>
            <p className="font-sans text-sm text-gray-500">{project.listHeadline || project.tagline}</p>
          </>
        ) : (
          <h2 className="font-sans font-medium text-lg leading-snug text-balance text-gray-900 sm:text-xl">
            {project.listHeadline || project.tagline}
          </h2>
        )}
      </div>
    </Link>
  );
}

export default function ProjectGrid({ onOpen }) {
  const [animate] = useState(() => !introPlayed);
  useEffect(() => {
    introPlayed = true;
  }, []);

  const visibleProjects = projects.filter((p) => !p.hideFromHome);

  return (
    <div className="columns-1 gap-6 sm:columns-2">
      {visibleProjects.map((project, i) => (
        <ProjectRow
          key={project.slug}
          project={project}
          onOpen={onOpen}
          animateClass={animate ? "motion-safe:animate-rise-up" : ""}
          style={animate ? { animationDelay: `${0.1 + i * 0.1}s` } : undefined}
        />
      ))}
    </div>
  );
}
