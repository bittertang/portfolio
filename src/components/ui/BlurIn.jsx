// Text that starts blurred and faded, then sharpens into place when the page
// loads. `delay` is in milliseconds, so several can be staggered; leave it out
// to show the text right away. `as` sets the HTML tag, and any other props are
// passed on to it. Visitors who prefer reduced motion don't see the effect.
export default function BlurIn({ as: Tag = "div", delay, className = "", children, ...props }) {
  const animate = delay !== undefined;

  return (
    <Tag
      {...props}
      className={`${animate ? "motion-safe:animate-blur-in" : ""} ${className}`}
      style={animate ? { animationDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
