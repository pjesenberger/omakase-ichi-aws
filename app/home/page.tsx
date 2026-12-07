import { Suspense } from "react";
import AppPage from "@/components/AppPage";
import Button from "@/components/Button";
import StatusBadge from "@/components/StatusBadge";
import Chevron from "@/components/Chevron";
import ReservationPopup, { popupId } from "@/components/ReservationPopup";
import CancelConfirm, { cancelId } from "@/components/CancelConfirm";
import { guests, reservationColumns, toReservation, type Reservation, type ReservationRow } from "@/lib/data";
import { formatDate, isUpcoming } from "@/lib/dates";
import { requireCustomer } from "@/lib/auth";
import { db } from "@/lib/db";

// Customer home: upcoming and past reservations, each one opens its booking details popup

export const metadata = { title: "My Reservations" };

const isNext = (r: Reservation) => r.status === "Booked" && isUpcoming(r.date, r.time);

function ReservationCard({ r }: { r: Reservation }) {
  const upcoming = isNext(r);

  return (
    <li>
      <button
        popoverTarget={popupId(r)}
        className="flex min-h-[100px] w-full items-center gap-3 bg-white px-4 py-4 text-left hover:shadow-sm sm:gap-6 sm:px-5"
      >
        <span className="flex-1">
          <span className="block text-lg font-medium text-ink sm:text-[28px]">
            {formatDate(r.date)} · {r.time}
          </span>
          <span className="block text-sm font-medium text-muted sm:text-lg">
            {r.branch} · {guests(r.partySize)} · {r.ref}
          </span>
        </span>
        <StatusBadge status={r.status} />
        <span className="sm:pr-2.5">
          <Chevron />
        </span>
      </button>
      <ReservationPopup title="Booking Details" reservation={r}>
        {upcoming && (
          <>
            <p className="mt-5 text-sm text-red">Please arrive 15 minutes before your reservation time.</p>
            <Button size="lg" color="outline" popoverTarget={cancelId(r)} className="mt-5">
              Cancel reservation
            </Button>
          </>
        )}
      </ReservationPopup>
      {upcoming && <CancelConfirm reservation={r} />}
    </li>
  );
}

function Section({ title, list }: { title: string; list: Reservation[] }) {
  if (list.length === 0) return null;

  return (
    <section className="mt-10 first:mt-0">
      <h2 className="mb-3.5 text-base font-medium text-muted uppercase">{title}</h2>
      <ul className="flex flex-col gap-3.5">
        {list.map((r) => (
          <ReservationCard key={r.ref} r={r} />
        ))}
      </ul>
    </section>
  );
}

async function CustomerHome() {
  const profile = await requireCustomer();
  const { rows } = await db.query<ReservationRow>(
    `select ${reservationColumns} from reservations where user_id = $1 order by date, time`,
    [profile.id],
  );
  const mine = rows.map(toReservation);
  const upcoming = mine.filter(isNext);
  const past = mine.filter((r) => !isNext(r)).reverse();

  return (
    <AppPage
      user={`Hi, ${profile.name}`}
      logoutTo="/"
      title="My Reservations"
      action={
        <Button href="/booking" size="lg" className="sm:w-[222px]!">
          Book a Table
        </Button>
      }
    >
      <div className="mt-[34px]">
        {mine.length === 0 ? (
          <p className="bg-white px-5 py-10 text-center text-lg text-muted">
            No reservations yet. Book your first table to see it here.
          </p>
        ) : (
          <>
            <Section title="Upcoming" list={upcoming} />
            <Section title="Past" list={past} />
          </>
        )}
      </div>
    </AppPage>
  );
}

export default function CustomerHomePage() {
  return (
    <Suspense>
      <CustomerHome />
    </Suspense>
  );
}
