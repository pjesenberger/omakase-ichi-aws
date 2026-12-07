import { Suspense } from "react";
import AppPage from "@/components/AppPage";
import StaffFilters from "@/components/StaffFilters";
import StatusBadge from "@/components/StatusBadge";
import Chevron from "@/components/Chevron";
import ReservationPopup, { popupId } from "@/components/ReservationPopup";
import CancelConfirm, { cancelId } from "@/components/CancelConfirm";
import { allSlots, allStatuses, guests, reservationColumns, toReservation, type ReservationRow, type Status } from "@/lib/data";
import { today } from "@/lib/dates";
import { requireStaff, type Profile } from "@/lib/auth";
import { db } from "@/lib/db";
import { markArrived } from "@/app/actions";
import SubmitButton from "@/components/SubmitButton";

// Staff dashboard: reservations of the staff member's branch, filtered by date, time slot and status

export const metadata = { title: "Staff Dashboard" };

const statusOrder: Record<Status, number> = { Booked: 0, Arrived: 1, Cancelled: 2 };

const columns = "grid items-center px-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.7fr)_minmax(0,1.3fr)_minmax(0,0.8fr)_400px] lg:gap-x-4";

async function ReservationList({ staff, searchParams }: { staff: Profile; searchParams: PageProps<"/staff">["searchParams"] }) {
  const params = await searchParams;
  const param = (key: string) => (typeof params[key] === "string" ? params[key] : undefined);
  const date = param("date") ?? today();
  const time = param("time") ?? allSlots;
  const status = param("status") ?? allStatuses;

  const { rows } = await db.query<ReservationRow>(
    `select ${reservationColumns} from reservations
     where branch = $1 and date = $2 and ($3::text is null or time = $3) and ($4::text is null or status = $4)`,
    [staff.branch, date, time === allSlots ? null : time, status === allStatuses ? null : status],
  );

  const list = rows
    .map(toReservation)
    .sort((a, b) => statusOrder[a.status] - statusOrder[b.status] || a.time.localeCompare(b.time));

  return (
    <>
      <StaffFilters date={date} time={time} status={status} />

      <div className="mt-6">
        <div className={`${columns} mb-6 hidden whitespace-nowrap text-sm font-medium xl:text-base text-muted uppercase lg:grid`}>
          <span>Booking Ref</span>
          <span>Time Slot</span>
          <span>Customer</span>
          <span>Party Size</span>
          <span>Status</span>
        </div>

        {list.length === 0 && (
          <p className="bg-white px-5 py-10 text-center text-lg text-muted">No reservations for this selection.</p>
        )}
        <ul className="flex flex-col gap-3.5">
          {list.map((r) => (
            <li
              key={r.ref}
              className={`${columns} grid-cols-2 gap-y-3 rounded-[2px] bg-white py-5 text-base text-ink lg:h-[90px] lg:py-0`}
            >
              <span className="whitespace-nowrap text-xl font-medium lg:text-2xl xl:text-[28px]">{r.ref}</span>
              <span className="text-right lg:text-left">{r.time}</span>
              <span>
                <span className="block">{r.name}</span>
                <span className="block text-sm text-[#575656]">{r.phone}</span>
              </span>
              <span className="text-right lg:text-left">{guests(r.partySize)}</span>
              <span className="col-span-2 flex flex-wrap items-center gap-3 lg:col-span-1 lg:flex-nowrap lg:gap-4">
                <StatusBadge status={r.status} />
                <span className="ml-auto flex items-center gap-3 lg:gap-4">
                  {r.status === "Booked" && (
                    <>
                      <form action={markArrived}>
                        <input type="hidden" name="ref" value={r.ref} />
                        <SubmitButton pendingText="Saving…" className="h-[35px] w-[132px] bg-black text-sm font-semibold text-white hover:opacity-90">
                          Mark as Arrived
                        </SubmitButton>
                      </form>
                      <button
                        popoverTarget={cancelId(r)}
                        className="h-[35px] w-[90px] border border-red text-sm font-semibold text-red hover:bg-red hover:text-white"
                      >
                        Cancel
                      </button>
                    </>
                  )}
                  <button popoverTarget={popupId(r)} aria-label={`Details for ${r.ref}`} className="p-2.5">
                    <Chevron />
                  </button>
                </span>
              </span>
              <ReservationPopup title="Reservation Details" reservation={r} />
              {r.status === "Booked" && <CancelConfirm reservation={r} />}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

async function StaffDashboard({ searchParams }: PageProps<"/staff">) {
  const staff = await requireStaff();

  return (
    <AppPage user={`Staff · ${staff.role} · ${staff.branch}`} logoutTo="/staff/login" title="Reservations">
      <ReservationList staff={staff} searchParams={searchParams} />
    </AppPage>
  );
}

export default function StaffDashboardPage(props: PageProps<"/staff">) {
  return (
    <Suspense>
      <StaffDashboard {...props} />
    </Suspense>
  );
}
