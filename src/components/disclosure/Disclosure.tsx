type DisclosurePlaceholderProps = {
  label?: string;
};

export function DisclosurePlaceholder({
  label = "Disclosure demonstration",
}: DisclosurePlaceholderProps) {
  return (
    <div className="border border-dashed border-[#9bb5a5] bg-[#f7fbf8] p-6 text-sm text-[var(--ink-muted)]">
      {label}
    </div>
  );
}
