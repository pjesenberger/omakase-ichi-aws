// Labelled row for white cards, rows are separated by inset lines via cardStyle

export const cardStyle = "divide-y-[1.5px] divide-line bg-white px-5";

export function CardRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex min-h-[100px] flex-col gap-3 py-6 md:flex-row md:items-center">
      <span className="w-[194px] shrink-0 text-lg font-medium text-ink">{label}</span>
      {children}
    </div>
  );
}
