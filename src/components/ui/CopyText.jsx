import { useEffect, useRef, useState } from "react";

// Inline text that copies itself when clicked, e.g. an email address. A small
// "Copied" note shows below it for a moment. If the browser blocks copying,
// the text is selected instead so it can be copied by hand.
export default function CopyText({ children }) {
  const [copied, setCopied] = useState(false);
  const buttonRef = useRef(null);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(children);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.getSelection()?.selectAllChildren(buttonRef.current);
    }
  };

  return (
    <span className="relative inline-block">
      <button
        ref={buttonRef}
        type="button"
        onClick={copy}
        title="Click to copy"
        className="focus-ring underline select-text transition-colors hover:text-text-heading"
      >
        {children}
      </button>
      <span role="status" className="pointer-events-none absolute top-full left-1/2 -translate-x-1/2">
        {copied && (
          <span className="block bg-bg-inverse px-space-8 py-space-4 type-body-small text-text-inverse">Copied</span>
        )}
      </span>
    </span>
  );
}
