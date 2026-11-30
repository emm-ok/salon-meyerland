"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";

const initialForm = {
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    website: "",
};

type FormState = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
    const [form, setForm] = useState(initialForm);
    const [status, setStatus] = useState<FormState>("idle");
    const [errorMessage, setErrorMessage] = useState("");

    function updateField(
        field: keyof typeof initialForm,
        value: string,
    ) {
        setForm((current) => ({
            ...current,
            [field]: value,
        }));

        if (status === "error") {
            setStatus("idle");
            setErrorMessage("");
        }
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (status === "submitting") return;

        setStatus("submitting");
        setErrorMessage("");

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(form),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Unable to send your message. Please try again.",
                );
            }

            setStatus("success");
            setForm(initialForm);
        } catch (error) {
            setStatus("error");
            setErrorMessage(
                error instanceof Error
                    ? error.message
                    : "Something went wrong. Please try again.",
            );
        }
    }

    if (status === "success") {
        return (
            <div
                className="flex min-h-[420px] flex-col items-center justify-center bg-background-soft px-6 py-12 text-center"
                role="status"
                aria-live="polite"
            >
                <CheckCircle2
                    size={42}
                    strokeWidth={1.4}
                    className="text-brand"
                />

                <h3 className="mt-6 font-[family-name:var(--font-playfair)] text-3xl text-foreground">
                    Message received.
                </h3>

                <p className="mt-4 max-w-sm text-sm leading-7 text-muted">
                    Thank you for reaching out to The Upper Hand Salon. We appreciate your
                    message and will get back to you as soon as we can.
                </p>

                <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-8 text-sm font-semibold text-brand underline underline-offset-4 transition-colors hover:text-brand-dark"
                >
                    Send another message
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
                <div>
                    <label
                        htmlFor="contact-name"
                        className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[#514B46]"
                    >
                        Your name *
                    </label>

                    <input
                        id="contact-name"
                        name="name"
                        autoComplete="name"
                        required
                        minLength={2}
                        maxLength={100}
                        value={form.name}
                        onChange={(event) => updateField("name", event.target.value)}
                        placeholder="Enter your name"
                        className="w-full border-b border-[#D8CFC4] bg-transparent px-0 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-light focus:border-brand"
                    />
                </div>

                <div>
                    <label
                        htmlFor="contact-email"
                        className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[#514B46]"
                    >
                        Email address *
                    </label>

                    <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        maxLength={254}
                        value={form.email}
                        onChange={(event) => updateField("email", event.target.value)}
                        placeholder="you@example.com"
                        className="w-full border-b border-[#D8CFC4] bg-transparent px-0 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-light focus:border-brand"
                    />
                </div>

                <div>
                    <label
                        htmlFor="contact-phone"
                        className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[#514B46]"
                    >
                        Phone number
                    </label>

                    <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        maxLength={30}
                        value={form.phone}
                        onChange={(event) => updateField("phone", event.target.value)}
                        placeholder="Your phone number"
                        className="w-full border-b border-[#D8CFC4] bg-transparent px-0 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-light focus:border-brand"
                    />
                </div>

                <div>
                    <label
                        htmlFor="contact-subject"
                        className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[#514B46]"
                    >
                        Subject *
                    </label>

                    <select
                        id="contact-subject"
                        name="subject"
                        required
                        value={form.subject}
                        onChange={(event) => updateField("subject", event.target.value)}
                        className="w-full border-b border-[#D8CFC4] bg-transparent px-0 py-3 text-sm text-foreground outline-none transition-colors focus:border-brand"
                    >
                        <option value="" disabled>
                            Select a subject
                        </option>
                        <option value="General enquiry">General enquiry</option>
                        <option value="Services and pricing">Services and pricing</option>
                        <option value="Appointment enquiry">Appointment enquiry</option>
                        <option value="Feedback">Feedback</option>
                        <option value="Other">Other</option>
                    </select>
                </div>
            </div>

            <div>
                <label
                    htmlFor="contact-message"
                    className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[#514B46]"
                >
                    Your message *
                </label>

                <textarea
                    id="contact-message"
                    name="message"
                    required
                    minLength={10}
                    maxLength={3000}
                    rows={5}
                    value={form.message}
                    onChange={(event) => updateField("message", event.target.value)}
                    placeholder="Tell us how we can help..."
                    className="w-full resize-y border-b border-[#D8CFC4] bg-transparent px-0 py-3 text-sm leading-7 text-foreground outline-none transition-colors placeholder:text-muted-light focus:border-brand"
                />
            </div>

            {/* Honeypot field for basic bot filtering */}
            <div
                aria-hidden="true"
                className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
            >
                <label htmlFor="contact-website">Website</label>
                <input
                    id="contact-website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(event) => updateField("website", event.target.value)}
                />
            </div>

            {status === "error" && (
                <p
                    role="alert"
                    className="text-sm leading-6 text-red-700"
                >
                    {errorMessage}
                </p>
            )}

            <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-xs text-xs leading-6 text-[#898179]">
                    By submitting this form, you agree to be contacted about your
                    enquiry.
                </p>

                <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex min-h-14 items-center justify-center gap-3 bg-brand px-7 text-sm font-semibold text-white transition-colors duration-300 hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {status === "submitting" ? (
                        <>
                            Sending
                            <Loader2 size={17} className="animate-spin" />
                        </>
                    ) : (
                        <>
                            Send message
                            <ArrowUpRight size={17} />
                        </>
                    )}
                </button>
            </div>
        </form>
    );
}