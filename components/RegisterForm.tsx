"use client";

import { useActionState } from "react";
import CenteredPage from "@/components/CenteredPage";
import Input from "@/components/Input";
import BirthDateInput from "@/components/BirthDateInput";
import Select from "@/components/Select";
import Button from "@/components/Button";
import FormError from "@/components/FormError";
import { register } from "@/app/actions";
import { branches, roles } from "@/lib/data";

// Register form shared by customers and staff, staff also picks a role and branch

export default function RegisterForm({ staff = false }: { staff?: boolean }) {
  const [state, action, pending] = useActionState(register, {});
  const v = state.values ?? {};

  return (
    <CenteredPage
      back="/"
      title={staff ? "Staff Register" : "Customer Register"}
      footer={{ text: "Already have an account?", label: "Log in", href: staff ? "/staff/login" : "/login" }}
    >
      <FormError message={state.error} />
      <form action={action} className="flex flex-col gap-3.5">
        {staff && <input type="hidden" name="staff" value="1" />}
        <div className="grid grid-cols-2 gap-3.5">
          <Input name="name" placeholder="Name" autoComplete="given-name" defaultValue={v.name} required />
          <Input name="surname" placeholder="Surname" autoComplete="family-name" defaultValue={v.surname} required />
        </div>
        <BirthDateInput key={`bday-${v.birthDate}`} defaultValue={v.birthDate} />
        <Input name="email" type="email" placeholder="Email" autoComplete="email" defaultValue={v.email} required />
        {!staff && <Input name="phone" type="tel" placeholder="Phone" autoComplete="tel" pattern="[0-9+ ]{9,15}" title="Phone number" defaultValue={v.phone} required />}
        <Input name="username" placeholder="Username" autoComplete="username" defaultValue={v.username} required />
        <Input name="password" type="password" placeholder="Password" autoComplete="new-password" minLength={8} pattern="(?=.*[A-Za-z])(?=.*\d).{8,}" title="At least 8 characters, with a letter and a number" required />
        {staff && (
          <div className="grid grid-cols-2 gap-3.5">
            <Select key={`role-${v.role}`} name="role" placeholder="Role" options={roles} defaultValue={v.role || ""} />
            <Select key={`branch-${v.branch}`} name="branch" placeholder="Branch" options={branches} defaultValue={v.branch || ""} />
          </div>
        )}
        <Button type="submit" size="lg" color={staff ? "black" : "red"} disabled={pending}>
          {pending ? "Creating account…" : "Create account"}
        </Button>
      </form>
    </CenteredPage>
  );
}
