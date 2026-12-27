// Case study section text. Eyebrow, heading and body are each optional.
// Phrases wrapped in <strong> inside `body` are medium weight,
// and links are underlined.
//
// On desktop the eyebrow sits on top, with the heading in the left column and
// the body in the right, level at the top. Below `lg` everything stacks.
//
// The dark theme has no padding of its own: put it inside a padded
// bg-bg-inverse section.
export default function SectionBlock({
  id,
  eyebrow,
  heading,
  body,
  theme = "light",
  headingLevel: Heading = "h2",
}) {
  const dark = theme === "dark";
  const headingColor = dark ? "text-text-inverse" : "text-text-heading";
  const textColor = dark ? "text-text-inverse" : "text-text-body";

  return (
    <section
      id={id}
      className={`flex w-full max-w-reading scroll-mt-space-40 flex-col gap-space-16 lg:grid lg:max-w-none lg:grid-cols-2 lg:items-start lg:gap-x-space-40 lg:gap-y-space-12 ${dark ? "bg-bg-inverse" : ""}`}
    >
      {(eyebrow || heading) && (
        <div className="flex flex-col gap-space-12 lg:contents">
          {eyebrow && <p className={`type-eyebrow lg:col-span-2 ${textColor}`}>{eyebrow}</p>}
          {heading && <Heading className={`type-caption ${headingColor}`}>{heading}</Heading>}
        </div>
      )}
      {body && (
        <div
          className={`max-w-callout type-body-small lg:col-start-2 ${textColor} [&_a]:focus-ring [&_a]:underline [&_a]:transition-colors [&_strong]:font-medium ${
            dark ? "" : "[&_a]:hover:text-text-heading"
          }`}
        >
          {body}
        </div>
      )}
    </section>
  );
}
