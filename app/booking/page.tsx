import { Suspense } from "react";
import AppPage from "@/components/AppPage";
import BookingForm from "@/components/BookingForm";
import BookingProvider, { ConfirmButton } from "@/components/BookingProvider";
import { requireCustomer } from "@/lib/auth";

// Book a table: branch, date, time slot and party size in one card, confirmation in a popup

export const metadata = { title: "Book a Table" };

async function Booking() {
  const profile = await requireCustomer();

  return (
    <BookingProvider>
      <AppPage
        user={`Hi, ${profile.name}`}
        logoutTo="/"
        title="Book a Table"
        back={{ label: "My Reservations", href: "/home" }}
        action={<ConfirmButton />}
      >
        <div className="mt-[34px]">
          <BookingForm />
        </div>
      </AppPage>
    </BookingProvider>
  );
}

export default function BookingPage() {
  return (
    <Suspense>
      <Booking />
    </Suspense>
  );
}
