import Link from "next/link";
import Logo from "@/components/Logo";

// Centered page frame: optional back link, logo, title, content and footer link

type Props = {
  title: string;
  back?: string;
  footer?: { text?: string; label: string; href: string };
  children: React.ReactNode;
};

export default function CenteredPage({ title, back, footer, children }: Props) {
  return (
    <main className="relative flex flex-1 flex-col items-center justify-center px-4 py-24">
      {back && (
        <Link href={back} className="absolute top-14 left-4 flex items-center gap-1.5 text-base text-ink sm:left-15">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3">
            <path d="M13 7H1.5M6.5 2 1.5 7l5 5" />
          </svg>
          Back
        </Link>
      )}
      <Logo width={110} />
      <h1 className="mt-9 text-[28px] font-semibold text-ink">{title}</h1>
      <div className="mt-7 w-[320px] max-w-full">{children}</div>
      {footer && (
        <p className="mt-8 text-base text-ink">
          {footer.text && `${footer.text} `}
          <Link href={footer.href} className="text-red underline underline-offset-4">
            {footer.label}
          </Link>
        </p>
      )}
    </main>
  );
}
