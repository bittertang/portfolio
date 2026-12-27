import WordReveal from "./WordReveal";

// Centered callout between two rules, for both stats and quotes. Add an
// `attribution` when it's a quote. With `reveal`, the text blurs in word by
// word when it scrolls into view; it has to be plain text for that.
export default function Callout({ children, attribution, reveal = false }) {
  return (
    <figure className="flex w-full max-w-callout flex-col gap-space-8 border-y border-border py-space-16 text-center text-text-body">
      {reveal ? (
        <WordReveal className="type-callout">{children}</WordReveal>
      ) : (
        <div className="type-callout">{children}</div>
      )}
      {attribution && <figcaption className="type-body">{attribution}</figcaption>}
    </figure>
  );
}
