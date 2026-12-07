// Site dropdown: with a placeholder it starts empty and must be picked

type Props = {
  placeholder?: string;
  options: string[];
} & React.SelectHTMLAttributes<HTMLSelectElement>;

export default function Select({ placeholder, options, className = "", ...props }: Props) {
  return (
    <div className="relative">
      <select
        defaultValue={placeholder ? "" : undefined}
        required={!!placeholder}
        className={`h-[46px] w-full appearance-none rounded-[2px] border-[1.5px] border-line bg-transparent pr-10 pl-4 text-base font-medium text-ink outline-none invalid:text-muted focus:border-ink ${className}`}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      <svg
        className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-muted"
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M3 5.5 7 9.5 11 5.5" />
      </svg>
    </div>
  );
}
