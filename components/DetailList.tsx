// Label / value list used for booking details

export default function DetailList({ rows }: { rows: string[][] }) {
  return (
    <dl className="divide-y-[1.5px] divide-line border-y-[1.5px] border-line">
      {rows.map(([label, value]) => (
        <div key={label} className="flex justify-between py-2.5 text-base">
          <dt className="text-muted">{label}</dt>
          <dd className="font-medium text-ink">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
