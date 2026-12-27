import { Link } from "react-router-dom";
import BlurIn from "./BlurIn";

// One row in the project index. Only the top border is drawn, so follow the
// last row in a list with a <Divider />.
//
// When the rows control what's shown next to them, `onActivate` runs on hover
// and keyboard focus, and `active` marks the current row with the darker color and
// a dot. Both are desktop only, since on mobile everything is shown at once.
//
// `revealDelay` (milliseconds) blurs the text in on load; the line stays put.
export default function WorkRow({ to, number, title, active = false, onActivate, revealDelay }) {
  return (
    <Link
      to={to}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      className={`focus-ring flex min-h-space-24 w-full items-center border-t border-border type-body-small text-text-body transition-colors hover:text-text-heading ${
        active ? "lg:text-text-heading" : ""
      }`}
    >
      <BlurIn as="span" delay={revealDelay} className="flex min-w-0 flex-1 items-center gap-space-16">
        <span className="w-space-20 shrink-0">{number}</span>
        <span className="min-w-0">{title}</span>
        {active && (
          <span
            aria-hidden="true"
            className="ml-auto hidden size-space-8 shrink-0 rounded-full bg-text-heading lg:block"
          />
        )}
      </BlurIn>
    </Link>
  );
}
