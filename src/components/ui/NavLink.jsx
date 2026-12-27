import { NavLink as RouterNavLink } from "react-router-dom";

const LINK_CLASS =
  "focus-ring type-body-small text-text-body transition-colors hover:text-text-heading aria-[current=page]:text-text-heading";

// Text link for the header and footer. Use `to` for pages on this site and
// `href` for anything else; websites open in a new tab, email links don't.
//
// The router sets aria-current="page" when a `to` link points at the page
// being viewed, which keeps it in the darker color.
export default function NavLink({ to, href, end, children }) {
  if (href) {
    const newTab = href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
    return (
      <a href={href} className={LINK_CLASS} {...newTab}>
        {children}
      </a>
    );
  }

  return (
    <RouterNavLink to={to} end={end} className={LINK_CLASS}>
      {children}
    </RouterNavLink>
  );
}
