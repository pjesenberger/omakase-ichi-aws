"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import Select from "@/components/Select";
import Input from "@/components/Input";
import { allSlots, allStatuses, timeSlots } from "@/lib/data";

// Staff filters: every change updates the URL, which refreshes the list

const style = "border-muted bg-white text-muted";

type Props = { date: string; time: string; status: string };

export default function StaffFilters({ date, time, status }: Props) {
  const router = useRouter();
  const [loading, startLoading] = useTransition();

  return (
    <>
      <form
        className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-[repeat(3,163px)]"
        onChange={(e) => {
          const params = new URLSearchParams([...new FormData(e.currentTarget)] as [string, string][]);
          startLoading(() => router.replace(`/staff?${params}`));
        }}
      >
        <Input name="date" type="date" defaultValue={date} required className={`col-span-2 sm:col-span-1 ${style}`} />
        <Select name="time" options={[allSlots, ...timeSlots]} defaultValue={time} className={style} />
        <Select name="status" options={[allStatuses, "Booked", "Arrived", "Cancelled"]} defaultValue={status} className={style} />
      </form>
      <p aria-live="polite" className={`mt-2 h-5 text-sm text-muted ${loading ? "" : "invisible"}`}>
        Loading…
      </p>
    </>
  );
}
