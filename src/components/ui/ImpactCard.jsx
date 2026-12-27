// One outcome with an icon. Wrap the key numbers in <strong>. `icon` is an
// <img> or <svg>, sized to 24px and treated as decoration.
export default function ImpactCard({ icon, children }) {
  return (
    <div className="flex w-full items-center gap-space-8 border border-border bg-surface px-space-8 py-space-16 type-body-small text-text-body [&_strong]:font-bold">
      {icon && (
        <span aria-hidden="true" className="size-space-24 shrink-0 [&>*]:size-full">
          {icon}
        </span>
      )}
      <p className="min-w-0">{children}</p>
    </div>
  );
}
