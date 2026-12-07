// Site text field

export default function Input({ className = "", ...props }: React.ComponentProps<"input">) {
  return (
    <input
      className={`h-[46px] w-full min-w-0 rounded-[2px] border-[1.5px] border-line bg-transparent px-4 text-base font-medium text-ink outline-none placeholder:text-muted focus:border-ink ${className}`}
      {...props}
    />
  );
}
