import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { contactSchema, sendContact } from "@/lib/contact.functions";

const field =
  "w-full rounded-2xl border border-input bg-muted px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition focus:border-primary";

export function ContactForm() {
  const send = useServerFn(sendContact);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      setError(parsed.error.issues[0].message);
      setStatus("error");
      return;
    }
    setStatus("sending");
    setError("");
    try {
      await send({ data: parsed.data });
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setError("Couldn't send right now — please try again in a moment.");
      setStatus("error");
    }
  };

  if (status === "sent")
    return (
      <div className="rounded-2xl bg-muted p-6 text-center">
        <div className="text-gradient text-2xl font-extrabold">Message sent ✓</div>
        <p className="mt-2 text-sm text-muted-foreground">Thanks for reaching out — I'll reply to your email soon.</p>
        <button onClick={() => setStatus("idle")} className="mt-4 text-sm font-semibold text-primary">Send another</button>
      </div>
    );

  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <input className={field} placeholder="Your name" maxLength={100} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className={field} type="email" placeholder="Your email" maxLength={255} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      </div>
      <textarea className={`${field} min-h-32 resize-y`} placeholder="Tell me about the role or project…" maxLength={2000} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
      {status === "error" && <p className="text-sm text-destructive">{error}</p>}
      <button disabled={status === "sending"} className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition hover:bg-primary/80 disabled:opacity-60">
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
