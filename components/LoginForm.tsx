"use client";

import { useActionState } from "react";
import CenteredPage from "@/components/CenteredPage";
import Input from "@/components/Input";
import Button from "@/components/Button";
import FormError from "@/components/FormError";
import { login } from "@/app/actions";

// Login form shared by customers and staff

export default function LoginForm({ staff = false }: { staff?: boolean }) {
  const [state, action, pending] = useActionState(login, {});

  return (
    <CenteredPage
      back="/"
      title={staff ? "Staff Login" : "Customer Login"}
      footer={{ text: "No account?", label: "Register", href: staff ? "/staff/register" : "/register" }}
    >
      <FormError message={state.error} />
      <form action={action} className="flex flex-col gap-3.5">
        {staff && <input type="hidden" name="staff" value="1" />}
        <Input name="username" placeholder="Username" autoComplete="username" defaultValue={state.values?.username} required />
        <Input name="password" type="password" placeholder="Password" autoComplete="current-password" required />
        <Button type="submit" size="lg" color={staff ? "black" : "red"} disabled={pending}>
          {pending ? "Logging in…" : "Log in"}
        </Button>
      </form>
    </CenteredPage>
  );
}
