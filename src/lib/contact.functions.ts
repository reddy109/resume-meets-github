import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  message: z.string().trim().min(10, "Message should be at least 10 characters").max(2000),
});

export const sendContact = createServerFn({ method: "POST" })
  .inputValidator((d) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const to = "hemanthkumarreddyk1@gmail.com";
    const res = await fetch(`https://formsubmit.co/ajax/${to}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json", Origin: "https://portfolio-hemanth.lovable.app", Referer: "https://portfolio-hemanth.lovable.app/" },
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        message: data.message,
        _subject: `Portfolio message from ${data.name}`,
        _replyto: data.email,
        _template: "table",
        _captcha: "false",
      }),
    });
    const body = await res.text();
    if (!res.ok) {
      console.error(`Contact send failed [${res.status}]: ${body}`);
      throw new Error("Could not send your message. Please try again later.");
    }
    return { ok: true };
  });
