import { Link } from "react-router-dom";

// One row in the project index. Only the top border is drawn, so follow the
// last row in a list with a <Divider />.
export default function WorkRow({ to, number, title }) {
  return (
    <Link
      to={to}
      className="focus-ring flex min-h-space-24 w-full items-center gap-space-16 border-t border-border type-body text-text-body transition-colors hover:text-text-heading"
    >
      <span className="w-space-20 shrink-0">{number}</span>
      <span className="min-w-0">{title}</span>
    </Link>
  );
}
