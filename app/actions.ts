"use server";

import { redirect } from "next/navigation";
import { after } from "next/server";
import { refresh } from "next/cache";
import { DatabaseError } from "pg";
import { db } from "@/lib/db";
import { currentProfile, requireCustomer, requireStaff } from "@/lib/auth";
import { checkPassword, endSession, hashPassword, startSession } from "@/lib/session";
import { branches, partySizes, reservationColumns, roles, timeSlots, toReservation, type Reservation, type ReservationRow } from "@/lib/data";
import { isUpcoming } from "@/lib/dates";
import { sendBookingCancelled, sendBookingConfirmed } from "@/lib/mail";
import { dateRule, emailRule, parseBirthDate, passwordRule, phoneRule } from "@/lib/validation";

// Server actions: register, login, logout, booking, cancel and mark as arrived

export type FormState = { error?: string; values?: Record<string, string> };

const field = (form: FormData, key: string) => String(form.get(key) ?? "").trim();

export async function register(_: FormState, form: FormData): Promise<FormState> {
  const staff = form.get("staff") === "1";
  const values = Object.fromEntries(
    ["name", "surname", "birthDate", "email", "phone", "username", "role", "branch"].map((k) => [k, field(form, k)]),
  );
  const password = String(form.get("password") ?? "");
  const fail = (error: string) => ({ error, values });

  if (!values.name || !values.surname || !values.username) return fail("Please fill in every field.");
  const birthDate = parseBirthDate(values.birthDate);
  if (!birthDate) return fail("Enter a valid date of birth.");
  if (!emailRule.test(values.email)) return fail("Enter a valid email address.");
  if (!staff && !phoneRule.test(values.phone)) return fail("Enter a valid phone number.");
  if (!passwordRule.test(password)) return fail("Password needs at least 8 characters, with a letter and a number.");
  if (staff && (!roles.includes(values.role) || !branches.includes(values.branch))) return fail("Choose a role and a branch.");

  const email = values.email.toLowerCase();
  const { rows: taken } = await db.query<{ username: string; email: string }>(
    "select username, email from profiles where username = $1 or email = $2",
    [values.username, email],
  );
  if (taken.some((t) => t.username === values.username)) return fail("This username is already taken.");
  if (taken.length) return fail("This email is already registered.");

  let id: string;
  try {
    const { rows } = await db.query<{ id: string }>(
      `insert into profiles (kind, name, surname, birth_date, email, phone, username, password_hash, role, branch)
       values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) returning id`,
      [
        staff ? "staff" : "customer",
        values.name,
        values.surname,
        birthDate,
        email,
        staff ? null : values.phone,
        values.username,
        await hashPassword(password),
        staff ? values.role : null,
        staff ? values.branch : null,
      ],
    );
    id = rows[0].id;
  } catch (e) {
    if (e instanceof DatabaseError && e.code === "23505") return fail("This username or email is already registered.");
    return fail("Could not create the account.");
  }

  await startSession(id);
  redirect(staff ? "/staff" : "/home");
}

export async function login(_: FormState, form: FormData): Promise<FormState> {
  const staff = form.get("staff") === "1";
  const username = field(form, "username");
  const fail = { error: "Wrong username or password.", values: { username } };

  const { rows } = await db.query<{ id: string; kind: string; password_hash: string }>(
    "select id, kind, password_hash from profiles where username = $1",
    [username],
  );
  const user = rows[0];
  if (!user || !(await checkPassword(String(form.get("password") ?? ""), user.password_hash))) return fail;

  if (user.kind !== (staff ? "staff" : "customer")) {
    return { error: staff ? "This is not a staff account." : "This is a staff account, use Staff login.", values: { username } };
  }

  await startSession(user.id);
  redirect(staff ? "/staff" : "/home");
}

export async function logout(to: string) {
  await endSession();
  redirect(to);
}

export type BookingState = { error?: string; booking?: Reservation };

export async function book(_: BookingState, form: FormData): Promise<BookingState> {
  const profile = await requireCustomer();
  const branch = field(form, "branch");
  const date = field(form, "date");
  const time = field(form, "time");
  const partySize = field(form, "partySize");

  if (!branches.includes(branch) || !timeSlots.includes(time) || !dateRule.test(date)) return { error: "invalid" };
  if (!partySizes.includes(partySize)) return { error: "party" };
  if (!isUpcoming(date, time)) return { error: "past" };

  const { rowCount } = await db.query(
    "select 1 from reservations where user_id = $1 and date = $2 and time = $3 and status <> 'Cancelled'",
    [profile.id, date, time],
  );
  if (rowCount) return { error: "duplicate" };

  let data: ReservationRow & { email: string };
  try {
    const { rows } = await db.query<ReservationRow & { email: string }>(
      `insert into reservations (user_id, name, phone, branch, date, time, party_size)
       values ($1, $2, $3, $4, $5, $6, $7) returning ${reservationColumns}, email`,
      [profile.id, `${profile.name} ${profile.surname}`, profile.phone, branch, date, time, Number(partySize)],
    );
    data = rows[0];
  } catch (e) {
    if (e instanceof DatabaseError && e.code === "23505") return { error: "duplicate" };
    if (e instanceof DatabaseError && (e.message === "past" || e.message === "full")) return { error: e.message };
    return { error: "failed" };
  }

  const { email, ...row } = data;
  const booking = toReservation(row);
  after(() => sendBookingConfirmed(email, booking.name, booking));
  return { booking };
}

async function setStatus(ref: string, from: string, to: string) {
  const profile = await currentProfile();
  if (!profile) return null;

  const { rows } = await db.query<ReservationRow & { email: string | null }>(
    `update reservations set status = $1
     where ref = $2 and status = $3 and ${profile.kind === "staff" ? "branch = $4" : "user_id = $4"}
     returning ${reservationColumns}, email`,
    [to, ref, from, profile.kind === "staff" ? profile.branch : profile.id],
  );
  refresh();
  return rows[0] ?? null;
}

export async function cancelReservation(form: FormData) {
  const data = await setStatus(field(form, "ref"), "Booked", "Cancelled");
  if (!data?.email) return;

  const { email, ...row } = data;
  const reservation = toReservation(row);
  after(() => sendBookingCancelled(email, reservation.name, reservation));
}

export async function markArrived(form: FormData) {
  const staff = await requireStaff();
  const { rows } = await db.query(
    `update reservations set status = 'Arrived' where ref = $1 and status = 'Booked' and branch = $2 returning ref`,
    [field(form, "ref"), staff.branch],
  );
  if (rows.length) refresh();
}
