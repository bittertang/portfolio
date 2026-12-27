// Reflection item. The title is optional.
export default function Lesson({ title, children }) {
  return (
    <div className="flex w-full max-w-reading flex-col gap-space-8">
      {title && <h3 className="type-label text-text-heading">{title}</h3>}
      <div className="type-body-small text-text-body [&_strong]:font-medium">{children}</div>
    </div>
  );
}
