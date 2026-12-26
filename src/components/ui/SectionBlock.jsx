// Case study section text. Eyebrow, heading and body are each optional.
// Phrases wrapped in <strong> inside `body` use the Body/Strong style.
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
      className={`flex w-full max-w-reading flex-col gap-space-16 ${dark ? "bg-bg-inverse" : ""}`}
    >
      {(eyebrow || heading) && (
        <div className="flex flex-col gap-space-12">
          {eyebrow && <p className={`type-eyebrow ${textColor}`}>{eyebrow}</p>}
          {heading && <Heading className={`type-lead ${headingColor}`}>{heading}</Heading>}
        </div>
      )}
      {body && <div className={`type-body ${textColor} [&_strong]:font-medium`}>{body}</div>}
    </section>
  );
}
