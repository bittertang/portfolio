import { NavLink as RouterNavLink } from "react-router-dom";

// Top navigation link. The router sets aria-current="page" when the link
// points at the page being viewed, which keeps it in the darker color.
export default function NavLink({ to, end, children }) {
  return (
    <RouterNavLink
      to={to}
      end={end}
      className="focus-ring type-body text-text-body transition-colors hover:text-text-heading aria-[current=page]:text-text-heading"
    >
      {children}
    </RouterNavLink>
  );
}
