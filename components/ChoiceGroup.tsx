// Row of selectable chips backed by radio inputs

type Props = {
  label: string;
  name: string;
  options: string[];
};

export default function ChoiceGroup({ label, name, options }: Props) {
  return (
    <div role="radiogroup" aria-label={label} className="grid grid-cols-3 gap-2.5 sm:flex sm:flex-wrap sm:gap-3.5">
      {options.map((option) => (
        <label
          key={option}
          className="flex h-[46px] cursor-pointer sm:w-[110px] items-center justify-center rounded-[2px] border-[1.5px] border-line text-base font-medium text-ink has-checked:border-red has-checked:bg-red has-checked:text-white"
        >
          <input type="radio" name={name} value={option} required className="sr-only" />
          {option}
        </label>
      ))}
    </div>
  );
}
