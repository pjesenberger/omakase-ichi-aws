import type { Status } from "@/lib/data";

// Colored reservation status label

const styles: Record<Status, string> = {
  Booked: "bg-[#e3efe5] text-[#2e6b3f]",
  Cancelled: "bg-[#f5e1e1] text-red",
  Arrived: "bg-[#ece8e2] text-[#5c5550]",
};

export default function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={`flex h-[35px] w-[90px] shrink-0 items-center justify-center text-sm font-semibold ${styles[status]}`}>
      {status}
    </span>
  );
}
