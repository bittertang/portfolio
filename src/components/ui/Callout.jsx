// Centered callout between two rules, for both stats and quotes. Add an
// `attribution` when it's a quote.
export default function Callout({ children, attribution }) {
  return (
    <figure className="flex w-full max-w-callout flex-col gap-space-8 border-y border-border py-space-16 text-center text-text-body">
      <div className="type-callout">{children}</div>
      {attribution && <figcaption className="type-body">{attribution}</figcaption>}
    </figure>
  );
}
