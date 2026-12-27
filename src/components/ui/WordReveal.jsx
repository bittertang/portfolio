import { Fragment, useEffect, useRef, useState } from "react";
import BlurIn from "./BlurIn";

const WORD_STEP = 50; // milliseconds between words

// Text that blurs in word by word the first time it scrolls into view. Pass
// plain text, so it can be split into words. `as` sets the HTML tag. Visitors
// who prefer reduced motion see the text right away.
export default function WordReveal({ as: Tag = "p", className, children }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    // Waits until half the text is clear of the bottom tenth of the window, so
    // the effect isn't missed at the edge of the screen. A bigger margin could
    // leave text near the end of a page hidden on tall screens.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.5 },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={className}>
      {children.split(" ").map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <BlurIn
            as="span"
            delay={seen ? i * WORD_STEP : undefined}
            className={`inline-block ${seen ? "" : "motion-safe:opacity-0"}`}
          >
            {word}
          </BlurIn>
        </Fragment>
      ))}
    </Tag>
  );
}
