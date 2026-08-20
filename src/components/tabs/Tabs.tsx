type TabsPlaceholderProps = {
  label?: string;
};

export function TabsPlaceholder({
  label = "Tabs demonstration",
}: TabsPlaceholderProps) {
  return (
    <div className="border border-dashed border-[#9bb5a5] bg-[#f7fbf8] p-6 text-sm text-[var(--ink-muted)]">
      {label}
    </div>
  );
}
