export function SectionLabel({ children }) {
  return (
    <div className="mb-6 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.32em] text-primary/90">
      <span className="h-px w-10 bg-primary/60" />
      {children}
    </div>
  );
}
