import { useState, type FormEvent } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  message: z.string().trim().min(10, "Message should be at least 10 characters").max(2000),
});

export function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "prepared" | "error">("idle");
  const [error, setError] = useState("");

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check the form details.");
      setStatus("error");
      return;
    }
    setError("");
    const subject = encodeURIComponent(`Portfolio message from ${parsed.data.name}`);
    const body = encodeURIComponent(
      `From: ${parsed.data.name}\nReply to: ${parsed.data.email}\n\n${parsed.data.message}`,
    );
    window.location.href = `mailto:hemanthkumarreddyk1@gmail.com?subject=${subject}&body=${body}`;
    setStatus("prepared");
  };

  if (status === "prepared")
    return (
      <div className="rounded-2xl bg-muted p-6 text-center">
        <div className="text-gradient text-2xl font-extrabold">Your email draft is ready</div>
        <p className="mt-2 text-sm text-muted-foreground">If a mail app is set up, your addressed message is ready there. Review it, then press send.</p>
        <Button type="button" variant="link" onClick={() => setStatus("idle")} className="mt-2">Write another</Button>
      </div>
    );

  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="sr-only" htmlFor="contact-name">Your name</label>
        <Input id="contact-name" placeholder="Your name" maxLength={100} autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <label className="sr-only" htmlFor="contact-email">Your email</label>
        <Input id="contact-email" type="email" placeholder="Your email" maxLength={255} autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      </div>
      <label className="sr-only" htmlFor="contact-message">Message</label>
      <Textarea id="contact-message" className="min-h-32 resize-y rounded-2xl border-input bg-muted placeholder:text-muted-foreground" placeholder="Tell me about the role or project…" maxLength={2000} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
      {status === "error" && <p role="alert" className="text-sm text-destructive">{error}</p>}
      <Button type="submit" className="rounded-full px-6 py-3 shadow-glow">Prepare email</Button>
    </form>
  );
}
