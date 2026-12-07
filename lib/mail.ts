import "server-only";
import { guests, type Reservation } from "@/lib/data";
import { formatDate } from "@/lib/dates";

// Booking emails sent through EmailJS (Gmail service), one template with subject, title and message

const details = (r: Reservation) =>
  [`Reference: ${r.ref}`, `Branch: ${r.branch}`, `Date: ${formatDate(r.date)}`, `Time: ${r.time}`, `Party size: ${guests(r.partySize)}`].join("\n");

async function send(to: string, name: string, subject: string, message: string) {
  const { EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY, EMAILJS_PRIVATE_KEY } = process.env;
  if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY || !EMAILJS_PRIVATE_KEY) return;

  try {
    const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: EMAILJS_SERVICE_ID,
        template_id: EMAILJS_TEMPLATE_ID,
        user_id: EMAILJS_PUBLIC_KEY,
        accessToken: EMAILJS_PRIVATE_KEY,
        template_params: { to_email: to, to_name: name, subject, message },
      }),
    });
    if (!res.ok) console.error("email failed", res.status, await res.text());
  } catch (e) {
    console.error("email failed", e);
  }
}

export const sendBookingConfirmed = (to: string, name: string, r: Reservation) =>
  send(
    to,
    name,
    `Booking confirmed - ${r.ref}`,
    `Hello ${name},\n\nYour reservation at Omakase Ichi is confirmed.\n\n${details(r)}\n\nPlease arrive 15 minutes before your reservation time.\n\nSee you soon,\nOmakase Ichi`,
  );

export const sendBookingCancelled = (to: string, name: string, r: Reservation) =>
  send(
    to,
    name,
    `Booking cancelled - ${r.ref}`,
    `Hello ${name},\n\nYour reservation at Omakase Ichi has been cancelled.\n\n${details(r)}\n\nYou can make a new booking any time on our website.\n\nOmakase Ichi`,
  );
