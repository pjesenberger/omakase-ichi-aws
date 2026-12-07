"use client";

import { startTransition, useEffect, useRef } from "react";
import { CardRow, cardStyle } from "@/components/Card";
import Input from "@/components/Input";
import ChoiceGroup from "@/components/ChoiceGroup";
import DetailList from "@/components/DetailList";
import Button from "@/components/Button";
import FormError from "@/components/FormError";
import { useBooking } from "@/components/BookingProvider";
import { branches, guests, partySizes, timeSlots } from "@/lib/data";
import { formatDate, today } from "@/lib/dates";

// Booking form, saves the reservation and shows the confirmation popup

const reasons: Record<string, string> = {
  past: "This time slot has already passed. Please choose another one.",
  full: "This time slot is fully booked. Please choose another one.",
  party: "Party size must be between 2 and 6 guests.",
  duplicate: "You already have a reservation for this time slot.",
  invalid: "Please choose a branch, a date and a time slot.",
  failed: "Could not save the reservation. Please try again.",
};

export default function BookingForm() {
  const popup = useRef<HTMLDivElement>(null);
  const date = useRef<HTMLInputElement>(null);
  const { state, action, pending } = useBooking();
  const booking = state.booking;

  useEffect(() => {
    if (date.current && !date.current.value) date.current.value = today();
  }, []);

  useEffect(() => {
    if (booking) popup.current?.showPopover();
  }, [booking]);

  return (
    <>
      <FormError message={state.error && reasons[state.error]} />
      <form
        id="booking"
        className={cardStyle}
        onSubmit={(e) => {
          e.preventDefault();
          if (pending) return;
          const data = new FormData(e.currentTarget);
          startTransition(() => action(data));
        }}
      >
        <CardRow label="Branch">
          <ChoiceGroup label="Branch" name="branch" options={branches} />
        </CardRow>
        <CardRow label="Date">
          <Input ref={date} name="date" type="date" required className="sm:w-[240px]!" />
        </CardRow>
        <CardRow label="Time slot">
          <ChoiceGroup label="Time slot" name="time" options={timeSlots} />
        </CardRow>
        <CardRow label="Party size">
          <ChoiceGroup label="Party size" name="partySize" options={partySizes} />
        </CardRow>
      </form>

      <div
        ref={popup}
        popover="manual"
        className="m-auto w-[384px] max-w-[calc(100%-32px)] rounded-[2px] bg-cream p-8 text-ink backdrop:bg-black/40"
      >
        <h2 className="mb-5 text-xl font-semibold">Booking Confirmed</h2>
        {booking && (
          <DetailList
            rows={[
              ["Reference", booking.ref],
              ["Branch", booking.branch],
              ["Date", formatDate(booking.date)],
              ["Time", booking.time],
              ["Party size", guests(booking.partySize)],
            ]}
          />
        )}
        <p className="mt-5 text-sm text-red">Please arrive 15 minutes before your reservation time.</p>
        <Button href="/home" size="lg" className="mt-5">
          My Reservations
        </Button>
      </div>
    </>
  );
}
