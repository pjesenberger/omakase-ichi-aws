create table profiles (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('customer','staff')),
  name text not null,
  surname text not null,
  birth_date date not null,
  email text not null unique,
  phone text,
  username text not null unique,
  password_hash text not null,
  role text check (role in ('Manager','Waiter','Cashier')),
  branch text check (branch in ('Sukhumvit','Silom','Thonglor'))
);

create sequence reservation_ref start 1000;

create table reservations (
  ref text primary key default 'OI-' || nextval('reservation_ref'),
  user_id uuid not null references profiles on delete cascade,
  name text not null,
  phone text not null,
  branch text not null check (branch in ('Sukhumvit','Silom','Thonglor')),
  date date not null,
  time text not null check (time in ('10:00','12:00','14:00','16:00','18:00','20:00')),
  party_size int not null check (party_size between 2 and 6),
  email text,
  status text not null default 'Booked' check (status in ('Booked','Arrived','Cancelled')),
  created_at timestamptz not null default now()
);

create or replace function check_reservation() returns trigger
language plpgsql as $$
begin
  perform pg_advisory_xact_lock(hashtext(new.branch || new.date || new.time));
  if (new.date + new.time::time) at time zone 'Asia/Bangkok' <= now() then
    raise exception 'past';
  end if;
  if (select count(*) from reservations
      where branch = new.branch and date = new.date and time = new.time
      and status <> 'Cancelled') >= 10 then
    raise exception 'full';
  end if;
  new.email := (select email from profiles where id = new.user_id);
  return new;
end $$;

create trigger before_reservation before insert on reservations
for each row execute function check_reservation();

create unique index one_booking_per_slot on reservations (user_id, date, time)
where status <> 'Cancelled';
