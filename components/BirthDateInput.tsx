"use client";

import { useEffect, useRef, useState } from "react";
import Input from "@/components/Input";
import { today } from "@/lib/dates";

// Date of birth picker, native wheel on iPhone, label shown while empty

export default function BirthDateInput({ defaultValue = "" }: { defaultValue?: string }) {
  const [value, setValue] = useState(defaultValue);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    input.current?.setAttribute("max", today());
  }, []);

  return (
    <label className="relative block">
      {!value && <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-base font-medium text-muted">Date of Birth</span>}
      <Input
        name="birthDate"
        type="date"
        min="1900-01-01"
        ref={input}
        autoComplete="bday"
        aria-label="Date of Birth"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className={`appearance-none text-left [&::-webkit-date-and-time-value]:text-left ${value ? "" : "text-transparent"}`}
        required
      />
    </label>
  );
}
