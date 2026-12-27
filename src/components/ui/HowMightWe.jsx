import WordReveal from "./WordReveal";

// The "How might we" question of a case study, centered in the content column.
// It blurs in word by word when it scrolls into view, so pass plain text.
export default function HowMightWe({ children }) {
  return (
    <WordReveal className="mx-auto w-full max-w-reading text-center type-display text-text-heading">
      {children}
    </WordReveal>
  );
}
