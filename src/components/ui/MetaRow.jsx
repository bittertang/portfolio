// Project facts row (Team, Tools, Timeline). Pass an array as `value` to put
// each entry on its own line. Follow the last row with a <Divider />.
export default function MetaRow({ label, value }) {
  return (
    <div className="flex w-full items-start justify-between gap-space-16 border-t border-border py-space-12 type-body-small text-text-body">
      <p className="shrink-0">{label}</p>
      <p className="text-right whitespace-pre-line">{Array.isArray(value) ? value.join("\n") : value}</p>
    </div>
  );
}
