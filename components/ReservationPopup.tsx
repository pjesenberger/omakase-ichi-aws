import DetailList from "@/components/DetailList";
import { reservationRows, type Reservation } from "@/lib/data";

// Reservation details popup, opened by any button with popoverTarget={popupId(reservation)}

export const popupId = (r: Reservation) => `reservation-${r.ref}`;

type Props = {
  title: string;
  reservation: Reservation;
  children?: React.ReactNode;
};

export default function ReservationPopup({ title, reservation, children }: Props) {
  const id = popupId(reservation);

  return (
    <div
      id={id}
      popover="auto"
      className="m-auto w-[384px] max-w-[calc(100%-32px)] rounded-[2px] bg-cream p-8 text-ink backdrop:bg-black/40"
    >
      <h2 className="mb-5 text-xl font-semibold">{title}</h2>
      <DetailList rows={reservationRows(reservation)} />
      {children}
      <button
        popoverTarget={id}
        popoverTargetAction="hide"
        className="mt-5 w-full text-base text-muted underline underline-offset-4"
      >
        Close
      </button>
    </div>
  );
}
