import Link from "next/link";

// Site button: renders a link if href is set, otherwise a regular button

const colors = {
  red: "bg-red text-white hover:opacity-90",
  black: "bg-black text-white hover:opacity-90",
  outline: "border-[1.5px] border-red text-red hover:bg-red hover:text-white",
};

const sizes = {
  sm: "h-[46px] text-base font-medium",
  md: "h-[52px] text-base font-medium",
  lg: "h-[51px] text-xl font-semibold",
};

type Props = {
  href?: string;
  color?: keyof typeof colors;
  size?: keyof typeof sizes;
  children: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button({ href, color = "red", size = "md", children, className = "", ...props }: Props) {
  const style = `flex w-full items-center justify-center rounded-[2px] disabled:cursor-wait disabled:opacity-60 ${sizes[size]} ${colors[color]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={style}>
        {children}
      </Link>
    );
  }

  return (
    <button className={style} {...props}>
      {children}
    </button>
  );
}
