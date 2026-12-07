import Logo from "@/components/Logo";
import Button from "@/components/Button";

// Home page: logo, welcome text and entry buttons for guests and staff

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-4">
      <Logo />
      <p className="mt-12 text-base tracking-[0.35em] text-[#4a4a4a]">いらっしゃいませ</p>
      <div className="mt-20 flex w-[246px] flex-col gap-[15px]">
        <Button href="/login">Book a Table</Button>
        <Button href="/staff/login" color="black">Staff</Button>
      </div>
    </main>
  );
}
