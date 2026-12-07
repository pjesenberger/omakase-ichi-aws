import SubmitButton from "@/components/SubmitButton";
import { cancelReservation } from "@/app/actions";
import type { Reservation } from "@/lib/data";

// Asks before cancelling, opened by any button with popoverTarget={cancelId(reservation)}

export const cancelId = (r: Reservation) => `cancel-${r.ref}`;

export default function CancelConfirm({ reservation: r }: { reservation: Reservation }) {
  const id = cancelId(r);

  return (
    <div
      id={id}
      popover="auto"
      className="m-auto w-[340px] max-w-[calc(100%-32px)] rounded-[2px] bg-cream p-8 text-center text-ink backdrop:bg-black/40"
    >
      <h2 className="text-xl font-semibold">Cancel this reservation?</h2>
      <p className="mt-2 text-base text-muted">This can&apos;t be undone.</p>
      <form action={cancelReservation} className="mt-6 flex flex-col gap-3.5">
        <input type="hidden" name="ref" value={r.ref} />
        <SubmitButton pendingText="Cancelling…" className="flex h-[51px] w-full items-center justify-center rounded-[2px] bg-red text-xl font-semibold text-white hover:opacity-90">
          Yes, cancel
        </SubmitButton>
        <button type="button" popoverTarget={id} popoverTargetAction="hide" className="text-base text-muted underline underline-offset-4">
          Keep reservation
        </button>
      </form>
    </div>
  );
}
