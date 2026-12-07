import Link from "next/link";
import Logo from "@/components/Logo";
import { logout } from "@/app/actions";
import SubmitButton from "@/components/SubmitButton";

// Logged-in page frame: header with user and log out, optional back link, title row and content

type Props = {
  user: string;
  logoutTo: string;
  title: string;
  back?: { label: string; href: string };
  action?: React.ReactNode;
  children: React.ReactNode;
};

export default function AppPage({ user, logoutTo, title, back, action, children }: Props) {
  return (
    <main className="w-full flex-1 px-4 pt-14 pb-24 sm:px-14">
      <header className="flex items-center justify-between gap-4">
        <div className="shrink-0">
          <Logo width={64} />
        </div>
        <div className="flex items-center gap-3.5">
          <span className="text-right text-sm text-ink sm:text-base">{user}</span>
          <form action={logout.bind(null, logoutTo)}>
            <SubmitButton pendingText="Logging out…" className="flex h-[31px] shrink-0 items-center rounded-[2px] border border-muted bg-white px-3 text-sm text-ink hover:border-ink">
              Log out
            </SubmitButton>
          </form>
        </div>
      </header>

      <div className="mt-[42px] h-6">
        {back && (
          <Link href={back.href} className="flex w-fit items-center gap-1.5 text-base text-ink">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3">
              <path d="M13 7H1.5M6.5 2 1.5 7l5 5" />
            </svg>
            {back.label}
          </Link>
        )}
      </div>

      <div className="mt-3.5 flex flex-col gap-5 sm:h-[51px] sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-[28px] font-semibold text-ink">{title}</h1>
        {action}
      </div>

      {children}
    </main>
  );
}
