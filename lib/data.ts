import { formatDate } from "@/lib/dates";

// Shared constants, types and display helpers

export const branches = ["Sukhumvit", "Silom", "Thonglor"];
export const roles = ["Manager", "Waiter", "Cashier"];
export const timeSlots = ["10:00", "12:00", "14:00", "16:00", "18:00", "20:00"];
export const partySizes = ["2", "3", "4", "5", "6"];
export const tablesPerSlot = 10;
export const allSlots = "All time slots";
export const allStatuses = "All statuses";

export type Status = "Booked" | "Arrived" | "Cancelled";

export type Reservation = {
  ref: string;
  name: string;
  phone: string;
  branch: string;
  date: string;
  time: string;
  partySize: number;
  status: Status;
};

export type ReservationRow = Omit<Reservation, "partySize"> & { party_size: number };

export const toReservation = ({ party_size, ...r }: ReservationRow): Reservation => ({ ...r, partySize: party_size });

export const reservationColumns = "ref, name, phone, branch, date, time, party_size, status";

export const guests = (n: number) => `${n} guests`;

export const reservationRows = (r: Reservation) => [
  ["Reference", r.ref],
  ["Name", r.name],
  ["Phone", r.phone],
  ["Branch", r.branch],
  ["Date", formatDate(r.date)],
  ["Time", r.time],
  ["Party size", guests(r.partySize)],
  ["Status", r.status],
];
