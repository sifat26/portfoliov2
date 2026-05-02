"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { socialLinks, type SocialLink } from "@/lib/data";
import { GitBranch, Link, Mail } from "lucide-react";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const ICON_MAP: Partial<Record<SocialLink["icon"], React.ReactNode>> = {
  github: <GitBranch className="w-4 h-4" />,
  linkedin: <Link className="w-4 h-4" />,
  email: <Mail className="w-4 h-4" />,
  twitter: null,
  facebook: <Link className="w-4 h-4" />,
  instagram: <Link className="w-4 h-4" />,
  phone: <Link className="w-4 h-4" />
};

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<FormState>>({});

  const validate = (): boolean => {
    const e: Partial<FormState> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
      e.email = "A valid email is required";
    if (!form.message.trim() || form.message.trim().length < 10)
      e.message = "Message must be at least 10 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    // Simulate async send (swap this for Resend / EmailJS / fetch)
    await new Promise((res) => setTimeout(res, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="py-24 px-4 sm:px-6 border-t border-border/40"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="mb-14 text-center animate-fade-up">
          <div className="section-label">
            Contact
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-foreground">
            Let's Work Together
          </h2>
          <p className="text-muted-foreground max-w-sm mx-auto text-sm leading-relaxed">
            Have a project in mind or just want to connect? Send me a message —
            I reply within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 max-w-4xl mx-auto">
          {/* Contact card */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="glass-card p-6">
              <h3 className="text-sm font-bold text-foreground mb-4">
                Connect with me
              </h3>
              <div className="flex flex-col gap-3">
                {socialLinks.map((link) => {
                  const icon = ICON_MAP[link.icon];
                  if (!icon) return null;
                  return (
                    <a
                      key={link.label}
                      id={`contact-social-${link.label.toLowerCase()}`}
                      href={link.href}
                      target={link.icon !== "email" ? "_blank" : undefined}
                      rel="noreferrer"
                      className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary hover:bg-primary/10 px-3 py-2.5 rounded-xl transition-all duration-300"
                    >
                      <span className="text-primary">{icon}</span>
                      {link.href.replace(/^(mailto:|https?:\/\/)/, "")}
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/5">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                  Available for work
                </p>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                I'm currently open to freelance projects, contract work, and
                full-time opportunities.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center gap-4 py-16 text-center">
                <div className="w-14 h-14 rounded-full bg-emerald-500/10 flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7 text-emerald-500" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  Message sent!
                </h3>
                <p className="text-sm text-muted-foreground max-w-xs">
                  Thanks for reaching out. I'll get back to you within 24
                  hours.
                </p>
                <button
                  id="contact-send-another"
                  className="btn-outline mt-2"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: "", email: "", subject: "", message: "" });
                  }}
                >
                  Send another
                </button>
              </div>
            ) : (
              <form
                id="contact-form"
                onSubmit={handleSubmit}
                noValidate
                className="flex flex-col gap-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-name"
                      className="text-xs font-medium text-muted-foreground"
                    >
                      Name *
                    </label>
                    <Input
                      id="contact-name"
                      name="name"
                      placeholder="Jane Smith"
                      value={form.name}
                      onChange={handleChange}
                      className={`rounded-xl h-10 ${
                        errors.name ? "border-destructive" : ""
                      }`}
                    />
                    {errors.name && (
                      <p className="text-[11px] text-destructive">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-email"
                      className="text-xs font-medium text-muted-foreground"
                    >
                      Email *
                    </label>
                    <Input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="jane@example.com"
                      value={form.email}
                      onChange={handleChange}
                      className={`rounded-xl h-10 ${
                        errors.email ? "border-destructive" : ""
                      }`}
                    />
                    {errors.email && (
                      <p className="text-[11px] text-destructive">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Subject */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="text-xs font-medium text-muted-foreground"
                  >
                    Subject
                  </label>
                  <Input
                    id="contact-subject"
                    name="subject"
                    placeholder="Project enquiry, freelance, etc."
                    value={form.subject}
                    onChange={handleChange}
                    className="rounded-xl h-10"
                  />
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-message"
                    className="text-xs font-medium text-muted-foreground"
                  >
                    Message *
                  </label>
                  <Textarea
                    id="contact-message"
                    name="message"
                    placeholder="Tell me about your project..."
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    className={`rounded-xl resize-none ${
                      errors.message ? "border-destructive" : ""
                    }`}
                  />
                  {errors.message && (
                    <p className="text-[11px] text-destructive">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  id="contact-submit"
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full justify-center mt-2"
                >
                  {loading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
