"use client";
import { useState } from "react";
import { formMessage } from "@/lib/booking";
import { WaOutput } from "./WaOutput";

export type Field = { id: string; label: string; type?: "text" | "tel" | "select"; options?: string[]; placeholder?: string; required?: boolean; defaultValue?: string };

/** Partner sign-up form. Submits to WhatsApp for now; swap `onSubmit` for a POST to the Go API when it exists. */
export function SignupForm({ intro, fields, submit }: { intro: string; fields: Field[]; submit: string }) {
  const [msg, setMsg] = useState<string | null>(null);
  return (
    <form className="formgrid" onSubmit={(e) => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget);
      setMsg(formMessage(intro, fields.map((f) => [f.label, String(fd.get(f.id) ?? "")])));
    }}>
      <div className="two">
        {fields.map((f) => (
          <div key={f.id}>
            <label htmlFor={f.id}>{f.label}</label>
            {f.type === "select"
              ? <select id={f.id} name={f.id} defaultValue={f.defaultValue}>{f.options?.map((o) => <option key={o}>{o}</option>)}</select>
              : <input id={f.id} name={f.id} type={f.type ?? "text"} placeholder={f.placeholder} required={f.required} defaultValue={f.defaultValue} />}
          </div>
        ))}
      </div>
      <button className="btn" type="submit" style={{ alignSelf: "start" }}>{submit}</button>
      <WaOutput message={msg} />
    </form>
  );
}
