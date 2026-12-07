"use client";

import { useFormStatus } from "react-dom";

// Submit button that is disabled and shows a loading label while its form is being sent

type Props = { pendingText: string } & React.ButtonHTMLAttributes<HTMLButtonElement>;

export default function SubmitButton({ pendingText, children, className = "", ...props }: Props) {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending} className={`disabled:cursor-wait disabled:opacity-60 ${className}`} {...props}>
      {pending ? pendingText : children}
    </button>
  );
}
