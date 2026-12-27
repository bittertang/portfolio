// Case study table of contents. `items` is [{ id, label }], where each id
// matches a section on the page. Get `activeId` from useActiveSection.
//
// The page decides where this sits (sticky column, hidden on mobile).
export default function CaseStudyNav({ items, activeId }) {
  return (
    <nav aria-label="Case study sections" className="w-full">
      <ul className="flex flex-col">
        {items.map(({ id, label }) => {
          const active = id === activeId;
          return (
            <li key={id}>
              {/* The thicker active rule is drawn over the 1px border, so the
                  label doesn't shift sideways when a section becomes active. */}
              <a
                href={`#${id}`}
                aria-current={active ? "location" : undefined}
                className={`focus-ring-inset relative block border-l type-body-small border-border py-space-4 pl-space-12 transition-colors ${
                  active
                    ? "font-medium text-text-heading before:absolute before:inset-y-0 before:-left-px before:border-l-2 before:border-text-heading"
                    : "text-text-body hover:text-text-heading"
                }`}
              >
                {label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
