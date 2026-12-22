"use client";
import { useState, type FormEvent } from "react";
import { Mail, Phone, MapPin, ArrowUpRight, Check, Copy } from "lucide-react";
import { siteConfig as site } from "@/data/site";
import { BrandIcon } from "@/components/shared/BrandIcon";

const contact = site.contact;
export function Contact() {
  const [status, setStatus] = useState("");
  const [copy, setCopy] = useState("");
  const [busy, setBusy] = useState(false);
  async function prepare(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name")).trim(),
      email = String(data.get("email")).trim(),
      message = String(data.get("message")).trim();
    if (!name || !message) {
      setStatus("Please fill in your name and message.");
      return;
    }
    if (contact.formEndpoint) {
      setBusy(true);
      try {
        const r = await fetch(contact.formEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ name, email, message }),
        });
        if (!r.ok) throw new Error();
        form.reset();
        setStatus("Thank you. Your message was sent.");
      } catch {
        setStatus("Unable to send. Please email me directly.");
      } finally {
        setBusy(false);
      }
    } else {
      const body = encodeURIComponent(message + "\n\n" + name + "\n" + email);
      window.location.href =
        "mailto:" +
        contact.email +
        "?subject=" +
        encodeURIComponent("Portfolio inquiry from " + name) +
        "&body=" +
        body;
      setStatus(
        "Finish sending in your email app. If it didn’t open, copy my address and email me directly.",
      );
    }
  }
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopy("Copied");
      setTimeout(() => setCopy(""), 2500);
    } catch {
      setCopy("Select the email address to copy it.");
    }
  }
  return (
    <section id="contact">
      <div className="wrap block contact">
        <div>
          <div className="eyebrow">Contact</div>
          <h2>
            Let’s talk<span>.</span>
          </h2>
          <p>
            Have a role in mind or a production challenge to discuss? I’m based
            in Dammam and open to relocation.
          </p>
          <div className="channels" id="connect">
            <div className="email">
              <a href={"mailto:" + contact.email}>
                <Mail />
                {contact.email}
              </a>
              <button onClick={copyEmail} aria-label="Copy email address">
                {copy === "Copied" ? <Check /> : <Copy />}
              </button>
              <small role="status">{copy}</small>
            </div>
            <a href={contact.phoneHref}>
              <Phone />
              {contact.phone}
            </a>
            <a href={contact.mapUrl} target="_blank" rel="noopener noreferrer">
              <MapPin />
              {site.location}
            </a>
            <div className="socials">
              {site.socials
                .filter((s) => s.url)
                .map((s) => (
                  <a
                    key={s.id}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <BrandIcon name={s.brand} />
                    {s.name}
                    <ArrowUpRight />
                  </a>
                ))}
              {contact.whatsapp && (
                <a
                  href={"https://wa.me/" + contact.whatsapp.replace(/\D/g, "")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <BrandIcon name="whatsapp" />
                  WhatsApp
                  <ArrowUpRight />
                </a>
              )}
            </div>
          </div>
        </div>
        <form onSubmit={prepare}>
          <label>
            Your name
            <input name="name" required autoComplete="name" maxLength={85} />
          </label>
          <label>
            Email address
            <input
              name="email"
              required
              type="email"
              autoComplete="email"
              maxLength={160}
            />
          </label>
          <label>
            Message
            <textarea name="message" rows={3} required maxLength={950} />
          </label>
          <button className="button primary" disabled={busy}>
            {busy
              ? "Sending…"
              : contact.formEndpoint
                ? "Send message"
                : "Open email draft"}
            <ArrowUpRight />
          </button>
          <small role="status">
            {status ||
              (!contact.formEndpoint &&
                "Opens your email app so you can review and send.")}
          </small>
        </form>
      </div>
    </section>
  );
}
