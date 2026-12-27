import { useId, useRef, useState } from "react";
import { site } from "../data/content";
import { buttonClass } from "./ui";

type Field = { name: string; label: string; type?: "text" | "email" | "tel" | "textarea" | "select"; options?: string[]; optional?: boolean; autoComplete?: string; error?: string; hint?: string };
// Give a field its own `error` when the label is a question or a choice.
export const person: Field[] = [
  { name: "name", label: "Full name", autoComplete: "name" },
  { name: "email", label: "Email address", type: "email", autoComplete: "email" },
  { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel", optional: true },
];

function problem(f: Field, value: string) {
  if (!value.trim()) return f.optional ? "" : f.error ?? `Enter your ${f.label.toLowerCase()}.`;
  if (f.type === "email" && !/^\S+@\S+\.\S+$/.test(value)) return "Enter an email address in the format name@example.com.";
  if (f.type === "tel" && value.replace(/\D/g, "").length < 10) return "Enter a phone number with at least 10 digits.";
  return "";
}

/** Sends JSON to VITE_FORM_ENDPOINT. Until that is set, it says clearly that nothing was sent. */
export function ContactForm({ topic, fields, submit }: { topic: string; fields: Field[]; submit: string }) {
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed" | "off">("idle");

  const send = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const found = Object.fromEntries(fields.map((f) => [f.name, problem(f, data[f.name] ?? "")]).filter(([, m]) => m));
    setErrors(found);
    const firstBad = fields.find((f) => found[f.name]);
    if (firstBad) { setState("idle"); form.current?.querySelector<HTMLElement>(`[name="${firstBad.name}"]`)?.focus(); return; }
    if (!site.formEndpoint) { setState("off"); return; }
    setState("sending");
    try {
      const r = await fetch(site.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ topic, ...data }) });
      if (!r.ok) throw new Error(String(r.status));
      form.current?.reset();
      setState("sent");
    } catch { setState("failed"); }
  };

  const box = "mt-2 block min-h-14 w-full border-[2.5px] border-night bg-white px-4 py-3 text-lg text-night aria-invalid:border-pink";
  return (
    <form ref={form} onSubmit={send} noValidate className="grid gap-6">
      {fields.map((f) => {
        const key = `${id}-${f.name}`, bad = errors[f.name];
        const common = { id: key, name: f.name, className: box, autoComplete: f.autoComplete, "aria-invalid": bad ? true : undefined, "aria-describedby": bad ? `${key}-error` : f.hint ? `${key}-hint` : undefined, required: !f.optional };
        return (
          <div key={f.name}>
            <label htmlFor={key} className="font-semibold">{f.label}{f.optional && " (optional)"}</label>
            {f.hint && <p id={`${key}-hint`} className="text-base text-slate">{f.hint}</p>}
            {f.type === "textarea" ? <textarea {...common} rows={5} /> : f.type === "select" ? <select {...common} defaultValue=""><option value="" disabled>Choose one</option>{f.options!.map((o) => <option key={o}>{o}</option>)}</select> : <input {...common} type={f.type ?? "text"} />}
            {bad && <p id={`${key}-error`} className="mt-2 text-base font-semibold text-night">{bad}</p>}
          </div>
        );
      })}
      <button type="submit" disabled={state === "sending"} className={`${buttonClass("ink")} justify-self-start`}>{state === "sending" ? "Sending" : submit}</button>
      <div role="status">
        {state === "sent" && <p className="bg-leaf p-5 font-semibold">Sent. We will reply to the email address you gave.</p>}
        {state === "failed" && <p className="bg-turmeric p-5 font-semibold">This did not send. Check your connection and try again. Your answers are still here.</p>}
        {state === "off" && <p className="bg-turmeric p-5 font-semibold">This form is not connected yet, so nothing was sent.</p>}
      </div>
    </form>
  );
}
