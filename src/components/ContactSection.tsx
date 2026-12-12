import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Twitter, Mail, MapPin, Send } from "lucide-react";

const socials = [
  { icon: Github, href: "https://github.com/MasRizqi07", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/achmad-rizqi-mubarok-1863143a3/", label: "LinkedIn" },
  { icon: Twitter, href: "https://x.com/paacool07", label: "X / Twitter" },
  { icon: Mail, href: "mailto:achmadriskim07@gmail.com", label: "Email" },
];

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();
    if (!name || !email || !message) return;

    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    setStatus("Your email app should open with your message ready to send.");
    window.location.href = `mailto:achmadriskim07@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section-padding">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="glass-card glow-border relative overflow-hidden rounded-[2rem] p-6 sm:p-10 lg:p-14"
        >
          <div className="pointer-events-none absolute -right-20 -top-32 size-80 rounded-full bg-primary/[0.12] blur-[90px]" />
          <div className="relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div className="flex flex-col">
              <p className="eyebrow"><span className="size-1.5 rounded-full bg-primary" /> Your next idea starts here</p>
              <h2 className="mt-5 max-w-lg font-display text-4xl font-semibold leading-[1.05] tracking-[-0.06em] text-foreground sm:text-5xl">
                Let&apos;s make something <span className="text-primary">meaningful.</span>
              </h2>
              <p className="mt-5 max-w-md leading-7 text-muted-foreground">
                Have a project in mind, want to collaborate, or just want to say hi? I&apos;d love to hear from you.
              </p>

              <div className="mt-9 flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin size={16} className="text-primary" />
                Surabaya, Indonesia
              </div>
              <a href="mailto:achmadriskim07@gmail.com" className="mt-3 inline-flex w-fit items-center gap-2 text-sm font-medium text-foreground transition-colors duration-300 hover:text-primary">
                achmadriskim07@gmail.com <ArrowUpRight size={14} />
              </a>

              <div className="mt-auto flex gap-2 pt-8">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={social.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                    aria-label={social.label}
                    className="grid size-11 place-items-center rounded-full border border-border bg-background/40 text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
                  >
                    <social.icon size={17} />
                  </a>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-border/70 bg-background/40 p-5 sm:p-7">
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground">Send a note</h3>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">Your message opens in your email app — nothing is stored on this site.</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block space-y-2 text-xs font-medium text-muted-foreground">
                  Your name
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    required
                    maxLength={80}
                    value={form.name}
                    onChange={(event) => setForm({ ...form, name: event.target.value })}
                    className="min-h-12 w-full rounded-xl border border-border bg-card/70 px-4 text-sm text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground/60 focus:border-primary/60"
                    placeholder="Jane Smith"
                  />
                </label>
                <label className="block space-y-2 text-xs font-medium text-muted-foreground">
                  Email address
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                    maxLength={254}
                    value={form.email}
                    onChange={(event) => setForm({ ...form, email: event.target.value })}
                    className="min-h-12 w-full rounded-xl border border-border bg-card/70 px-4 text-sm text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground/60 focus:border-primary/60"
                    placeholder="jane@example.com"
                  />
                </label>
              </div>
              <label className="block space-y-2 text-xs font-medium text-muted-foreground">
                What&apos;s on your mind?
                <textarea
                  name="message"
                  required
                  rows={5}
                  minLength={10}
                  maxLength={2000}
                  value={form.message}
                  onChange={(event) => setForm({ ...form, message: event.target.value })}
                  className="w-full resize-y rounded-xl border border-border bg-card/70 px-4 py-3 text-sm leading-6 text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground/60 focus:border-primary/60"
                  placeholder="Tell me a little about your project..."
                />
              </label>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p aria-live="polite" className="min-h-5 text-xs text-primary">{status}</p>
                <button type="submit" className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0.75rem_2rem_hsl(var(--primary)/0.2)]">
                  Draft an email <Send size={15} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
