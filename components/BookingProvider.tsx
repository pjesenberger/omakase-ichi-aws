"use client";

import { createContext, use, useActionState } from "react";
import Button from "@/components/Button";
import { book, type BookingState } from "@/app/actions";

// Shares the booking action between the form and the Confirm button, which sits outside the form

type Booking = { state: BookingState; action: (data: FormData) => void; pending: boolean };

const BookingContext = createContext<Booking | null>(null);

export const useBooking = () => use(BookingContext)!;

export default function BookingProvider({ children }: { children: React.ReactNode }) {
  const [state, action, pending] = useActionState(book, {});
  return <BookingContext value={{ state, action, pending }}>{children}</BookingContext>;
}

export function ConfirmButton() {
  const { pending } = useBooking();
  return (
    <Button type="submit" form="booking" size="lg" disabled={pending} className="sm:w-[222px]!">
      {pending ? "Booking…" : "Confirm booking"}
    </Button>
  );
}
