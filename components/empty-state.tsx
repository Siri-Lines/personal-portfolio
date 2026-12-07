export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="sheet-quiet" style={{ borderLeft: "2px solid var(--rose)" }}>
      <h2 className="text-lg text-rose">{title}</h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-faded">{text}</p>
    </div>
  );
}
