"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
    ArrowLeft,
    ArrowRight,
    CalendarDays,
    Check,
    CheckCircle2,
    Clock3,
    LoaderCircle,
    Scissors,
    UserRound,
} from "lucide-react";

import type {
    BookingBarber,
    AvailableSlot,
    BookingService,
    CreatedAppointment,
} from "@/lib/booking/booking-client";

import {
    createAppointment,
    fetchAvailability,
    fetchBarbers,
} from "@/lib/booking/booking-client";

type BookingFlowProps = {
    service: BookingService;
};

type CustomerDetails = {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    customerNotes: string;
};

type Step = 0 | 1 | 2 | 3 | 4 | 5;

const steps = [
    "Barber",
    "Date",
    "Time",
    "Your details",
    "Review",
    "Confirmed",
] as const;

const initialCustomer: CustomerDetails = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    customerNotes: "",
};

function getSalonDate() {
    const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: "America/Chicago",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    }).formatToParts(new Date());

    const get = (type: string) =>
        parts.find((part) => part.type === type)?.value ?? "";

    return `${get("year")}-${get("month")}-${get("day")}`;
}

function addDays(dateString: string, days: number) {
    const date = new Date(`${dateString}T12:00:00`);
    date.setDate(date.getDate() + days);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

// A date selected in the date input is a calendar date, not a UTC timestamp.
function formatCalendarDate(dateString: string) {
    return new Intl.DateTimeFormat("en-US", {
        timeZone: "UTC",
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
    }).format(new Date(`${dateString}T12:00:00Z`));
}

// An appointment startAt value is an actual timestamp, so display it in Houston time.
function formatAppointmentDate(dateString?: string | Date | null) {
    if (!dateString) return "";

    const date = dateString instanceof Date
        ? dateString
        : new Date(dateString);

    if (Number.isNaN(date.getTime())) {
        return "";
    }

    return new Intl.DateTimeFormat("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
    }).format(date);
}

function formatTime(dateString: string) {
    return new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Chicago",
        hour: "numeric",
        minute: "2-digit",
    }).format(new Date(dateString));
}

function formatPrice(price: number) {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
    }).format(price);
}

function StepProgress({ currentStep }: { currentStep: Step }) {
    return (
        <div className="mb-10">
            <div className="mb-4 flex items-center justify-between gap-4">
                <p className="text-sm font-semibold text-foreground">
                    {currentStep === 5
                        ? "Booking complete"
                        : `Step ${currentStep + 1} of 5`}
                </p>

                <p className="text-xs text-muted">
                    {currentStep === 5
                        ? "Confirmation"
                        : steps[currentStep]}
                </p>
            </div>

            <div className="flex gap-2">
                {steps.slice(0, 5).map((step, index) => (
                    <div
                        key={step}
                        className={`h-1.5 flex-1 rounded-full transition-colors ${index <= currentStep
                                ? "bg-brand"
                                : "bg-border"
                            }`}
                    />
                ))}
            </div>
        </div>
    );
}

function BookingServiceSummary({
    service,
}: {
    service: BookingService;
}) {
    return (
        <div className="flex items-center gap-4 border-b border-border pb-6">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden bg-background-soft">
                {service.image ? (
                    <Image
                        src={service.image}
                        alt={service.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center">
                        <Scissors size={25} className="text-muted-light" />
                    </div>
                )}
            </div>

            <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                    {service.category.name}
                </p>

                <h2 className="mt-1 font-[var(--font-playfair)] text-xl text-foreground">
                    {service.name}
                </h2>

                <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted">
                    <span>{formatPrice(service.price)}</span>
                    <span className="h-1 w-1 rounded-full bg-muted-light" />
                    <span>{service.durationMinutes} minutes</span>
                </div>
            </div>

            <Link
                href={`/book?service=${encodeURIComponent(service.slug)}`}
                className="hidden text-xs font-semibold text-brand hover:underline sm:inline"
            >
                Change
            </Link>
        </div>
    );
}

function Field({
    label,
    value,
    onChange,
    placeholder,
    type = "text",
    required = false,
    autoComplete,
}: {
    label: string;
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    type?: string;
    required?: boolean;
    autoComplete?: string;
}) {
    return (
        <label className="block">
            <span className="mb-2 block text-sm font-medium text-foreground">
                {label}
                {required && <span className="ml-1 text-brand">*</span>}
            </span>

            <input
                type={type}
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder={placeholder}
                required={required}
                autoComplete={autoComplete}
                className="h-12 w-full border border-border bg-white px-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-light focus:border-brand"
            />
        </label>
    );
}

export function BookingFlow({ service }: BookingFlowProps) {
    const [step, setStep] = useState<Step>(0);

    const [barbers, setBarbers] = useState<BookingBarber[]>([]);
    const [selectedBarberId, setSelectedBarberId] = useState<string>("");

    const [date, setDate] = useState(getSalonDate());
    const [slots, setSlots] = useState<AvailableSlot[]>([]);
    const [selectedSlot, setSelectedSlot] = useState<AvailableSlot | null>(null);

    const [customer, setCustomer] = useState<CustomerDetails>(initialCustomer);

    const [loadingBarbers, setLoadingBarbers] = useState(true);
    const [loadingSlots, setLoadingSlots] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const [appointment, setAppointment] = useState<CreatedAppointment | null>(null);
    const [error, setError] = useState("");

    const minDate = getSalonDate();
    const maxDate = addDays(minDate, 60);

    const selectedBarber = useMemo(
        () => barbers.find((barber) => barber.id === selectedBarberId),
        [barbers, selectedBarberId],
    );

    const loadBarbers = useCallback(async () => {
        try {
            setLoadingBarbers(true);
            const result = await fetchBarbers();
            setBarbers(result);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to load barbers.",
            );
        } finally {
            setLoadingBarbers(false);
        }
    }, []);

    useEffect(() => {
        void loadBarbers();
    }, [loadBarbers]);

    const loadSlots = useCallback(async () => {
        if (!date) return;

        try {
            setLoadingSlots(true);
            setError("");
            setSelectedSlot(null);

            const result = await fetchAvailability(
                service.id,
                date,
                selectedBarberId || undefined,
            );

            setSlots(result);
        } catch (err) {
            setSlots([]);
            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to load available appointments.",
            );
        } finally {
            setLoadingSlots(false);
        }
    }, [date, selectedBarberId, service.id]);

    useEffect(() => {
        if (step === 2) {
            void loadSlots();
        }
    }, [step, loadSlots]);

    function updateCustomer<K extends keyof CustomerDetails>(
        field: K,
        value: CustomerDetails[K],
    ) {
        setCustomer((current) => ({
            ...current,
            [field]: value,
        }));
    }

    function goBack() {
        setError("");

        if (step > 0 && step < 5) {
            setStep((current) => (current - 1) as Step);
        }
    }

    function goNext() {
        setError("");

        if (step === 0 && !selectedBarberId && !barbers.length) {
            setError("No barbers are currently available for booking.");
            return;
        }

        if (step === 2 && !selectedSlot) {
            setError("Please select an available appointment time.");
            return;
        }

        if (step === 3) {
            if (
                !customer.firstName.trim() ||
                !customer.lastName.trim() ||
                !customer.phone.trim()
            ) {
                setError("Please complete your name and phone number.");
                return;
            }

            if (
                customer.email.trim() &&
                !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)
            ) {
                setError("Please enter a valid email address.");
                return;
            }
        }

        setStep((current) => Math.min(current + 1, 4) as Step);
    }

    async function submitBooking() {
        if (!selectedSlot) {
            setError("Please select an appointment time.");
            return;
        }

        try {
            setSubmitting(true);
            setError("");

            const created = await createAppointment({
                serviceId: service.id,
                barberId: selectedSlot.barberId,
                startAt: selectedSlot.startAt,
                firstName: customer.firstName.trim(),
                lastName: customer.lastName.trim(),
                email: customer.email.trim() || undefined,
                phone: customer.phone.trim(),
                customerNotes: customer.customerNotes.trim() || undefined,
            });

            setAppointment(created);
            setStep(5);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Your appointment could not be created. Please try another time.",
            );
        } finally {
            setSubmitting(false);
        }
    }

    const inputClass =
        "h-12 w-full border border-border bg-white px-4 text-sm text-foreground outline-none focus:border-brand";

    return (
        <div className="mx-auto max-w-5xl">
            <div className="mb-8">
                <Link
                    href={`/book?service=${encodeURIComponent(service.slug)}`}
                    className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-brand"
                >
                    <ArrowLeft size={16} />
                    Back to service details
                </Link>

                <h1 className="mt-6 font-[var(--font-playfair)] text-4xl text-foreground md:text-5xl">
                    {step === 5 ? "You're all set." : "Book your appointment."}
                </h1>

                <p className="mt-3 max-w-xl text-sm leading-7 text-muted">
                    {step === 5
                        ? "Your appointment request has been received."
                        : "A few details, and we'll have your visit arranged."}
                </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-[1fr_320px] lg:gap-12">
                <section className="min-w-0 bg-white p-5 shadow-[0_12px_45px_rgba(37,34,32,0.04)] sm:p-8 md:p-10">
                    {step !== 5 && <StepProgress currentStep={step} />}

                    <BookingServiceSummary service={service} />

                    {error && (
                        <div
                            role="alert"
                            className="mt-6 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                        >
                            {error}
                        </div>
                    )}

                    {/* STEP 1: BARBER */}
                    {step === 0 && (
                        <div className="pt-8">
                            <div className="mb-6">
                                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                                    Step 1
                                </p>
                                <h2 className="mt-2 font-[var(--font-playfair)] text-2xl text-foreground">
                                    Choose your barber
                                </h2>
                                <p className="mt-2 text-sm leading-6 text-muted">
                                    Choose someone you prefer, or let us find an available barber for you.
                                </p>
                            </div>

                            {loadingBarbers ? (
                                <div className="flex items-center gap-3 py-10 text-sm text-muted">
                                    <LoaderCircle className="animate-spin" size={18} />
                                    Loading our barbers...
                                </div>
                            ) : (
                                <div className="grid gap-3 sm:grid-cols-2">
                                    <button
                                        type="button"
                                        onClick={() => setSelectedBarberId("")}
                                        className={`flex min-h-24 items-center gap-4 border p-4 text-left transition-colors ${selectedBarberId === ""
                                                ? "border-brand bg-brand/[0.04]"
                                                : "border-border hover:border-brand-light"
                                            }`}
                                    >
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-background-soft text-brand">
                                            <Scissors size={21} />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-foreground">
                                                Any available barber
                                            </p>
                                            <p className="mt-1 text-xs text-muted">
                                                First available appointment
                                            </p>
                                        </div>
                                        {selectedBarberId === "" && (
                                            <Check size={17} className="ml-auto text-brand" />
                                        )}
                                    </button>

                                    {barbers.map((barber) => {
                                        const selected = selectedBarberId === barber.id;

                                        return (
                                            <button
                                                key={barber.id}
                                                type="button"
                                                onClick={() => setSelectedBarberId(barber.id)}
                                                className={`flex min-h-24 items-center gap-4 border p-4 text-left transition-colors ${selected
                                                        ? "border-brand bg-brand/[0.04]"
                                                        : "border-border hover:border-brand-light"
                                                    }`}
                                            >
                                                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-background-soft">
                                                    {barber.image ? (
                                                        <Image
                                                            src={barber.image}
                                                            alt={barber.name}
                                                            fill
                                                            sizes="48px"
                                                            className="object-cover"
                                                        />
                                                    ) : (
                                                        <div className="flex h-full items-center justify-center text-brand">
                                                            <UserRound size={21} />
                                                        </div>
                                                    )}
                                                </div>

                                                <div className="min-w-0">
                                                    <p className="font-semibold text-foreground">
                                                        {barber.name}
                                                    </p>
                                                    <p className="mt-1 text-xs text-muted">
                                                        {barber.title || "Barber"}
                                                    </p>
                                                </div>

                                                {selected && (
                                                    <Check size={17} className="ml-auto text-brand" />
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    )}

                    {/* STEP 2: DATE */}
                    {step === 1 && (
                        <div className="pt-8">
                            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                                Step 2
                            </p>
                            <h2 className="mt-2 font-[var(--font-playfair)] text-2xl text-foreground">
                                Choose a date
                            </h2>
                            <p className="mt-2 text-sm leading-6 text-muted">
                                Select a date for your visit. Appointments are shown in Houston local time.
                            </p>

                            <div className="mt-7 max-w-sm">
                                <label className="mb-2 block text-sm font-medium text-foreground">
                                    Appointment date
                                </label>

                                <div className="relative">
                                    <CalendarDays
                                        size={18}
                                        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brand"
                                    />
                                    <input
                                        type="date"
                                        min={minDate}
                                        max={maxDate}
                                        value={date}
                                        onChange={(event) => setDate(event.target.value)}
                                        className={`${inputClass} pl-11`}
                                    />
                                </div>

                                <p className="mt-3 text-xs text-muted-light">
                                    Available booking window: the next 60 days.
                                </p>
                            </div>
                        </div>
                    )}

                    {/* STEP 3: TIME */}
                    {step === 2 && (
                        <div className="pt-8">
                            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                                Step 3
                            </p>
                            <h2 className="mt-2 font-[var(--font-playfair)] text-2xl text-foreground">
                                Select a time
                            </h2>

                            <p className="mt-2 text-sm text-muted">
                                {formatCalendarDate(date)}
                            </p>

                            {selectedBarber && (
                                <p className="mt-1 text-xs text-muted">
                                    Barber: {selectedBarber.name}
                                </p>
                            )}

                            {loadingSlots ? (
                                <div className="flex items-center gap-3 py-12 text-sm text-muted">
                                    <LoaderCircle className="animate-spin" size={18} />
                                    Checking available appointments...
                                </div>
                            ) : slots.length === 0 ? (
                                <div className="mt-7 border border-border bg-background p-6">
                                    <CalendarDays size={24} className="text-brand" />
                                    <p className="mt-4 font-semibold text-foreground">
                                        No available times for this date.
                                    </p>
                                    <p className="mt-2 text-sm leading-6 text-muted">
                                        Try another date or choose a different barber.
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => setStep(1)}
                                        className="mt-4 text-sm font-semibold text-brand hover:underline"
                                    >
                                        Choose another date
                                    </button>
                                </div>
                            ) : (
                                <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
                                    {slots.map((slot) => {
                                        const selected =
                                            selectedSlot?.startAt === slot.startAt &&
                                            selectedSlot?.barberId === slot.barberId;

                                        return (
                                            <button
                                                key={`${slot.barberId}-${slot.startAt}`}
                                                type="button"
                                                onClick={() => setSelectedSlot(slot)}
                                                className={`border px-3 py-4 text-center transition-colors ${selected
                                                        ? "border-brand bg-brand text-white"
                                                        : "border-border text-foreground hover:border-brand-light"
                                                    }`}
                                            >
                                                <span className="block text-sm font-semibold">
                                                    {slot.label || formatTime(slot.startAt)}
                                                </span>

                                                {!selectedBarber && (
                                                    <span
                                                        className={`mt-1 block text-[10px] ${selected ? "text-white/75" : "text-muted"
                                                            }`}
                                                    >
                                                        {slot.barberName}
                                                    </span>
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>
                            )}

                            <button
                                type="button"
                                onClick={loadSlots}
                                disabled={loadingSlots}
                                className="mt-5 text-xs font-semibold text-brand hover:underline disabled:opacity-50"
                            >
                                Refresh availability
                            </button>
                        </div>
                    )}

                    {/* STEP 4: CUSTOMER DETAILS */}
                    {step === 3 && (
                        <div className="pt-8">
                            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                                Step 4
                            </p>
                            <h2 className="mt-2 font-[var(--font-playfair)] text-2xl text-foreground">
                                Your details
                            </h2>
                            <p className="mt-2 text-sm leading-6 text-muted">
                                Tell us who we're booking for. Your phone number is required for appointment identification.
                            </p>

                            <div className="mt-7 grid gap-5 sm:grid-cols-2">
                                <Field
                                    label="First name"
                                    value={customer.firstName}
                                    onChange={(value) => updateCustomer("firstName", value)}
                                    placeholder="First name"
                                    autoComplete="given-name"
                                    required
                                />

                                <Field
                                    label="Last name"
                                    value={customer.lastName}
                                    onChange={(value) => updateCustomer("lastName", value)}
                                    placeholder="Last name"
                                    autoComplete="family-name"
                                    required
                                />

                                <Field
                                    label="Email address"
                                    value={customer.email}
                                    onChange={(value) => updateCustomer("email", value)}
                                    placeholder="you@example.com"
                                    type="email"
                                    autoComplete="email"
                                />

                                <Field
                                    label="Phone number"
                                    value={customer.phone}
                                    onChange={(value) => updateCustomer("phone", value)}
                                    placeholder="Your phone number"
                                    type="tel"
                                    autoComplete="tel"
                                    required
                                />
                            </div>

                            <label className="mt-5 block">
                                <span className="mb-2 block text-sm font-medium text-foreground">
                                    Additional notes
                                    <span className="ml-2 text-xs font-normal text-muted-light">
                                        Optional
                                    </span>
                                </span>

                                <textarea
                                    rows={4}
                                    value={customer.customerNotes}
                                    onChange={(event) =>
                                        updateCustomer("customerNotes", event.target.value)
                                    }
                                    placeholder="Anything you'd like your barber to know?"
                                    className="w-full resize-y border border-border bg-white px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted-light focus:border-brand"
                                />
                            </label>
                        </div>
                    )}

                    {/* STEP 5: REVIEW */}
                    {step === 4 && selectedSlot && (
                        <div className="pt-8">
                            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                                Step 5
                            </p>
                            <h2 className="mt-2 font-[var(--font-playfair)] text-2xl text-foreground">
                                Review your appointment
                            </h2>
                            <p className="mt-2 text-sm text-muted">
                                Check your details before confirming your booking.
                            </p>

                            <div className="mt-7 divide-y divide-border border-y border-border">
                                <ReviewRow
                                    label="Service"
                                    value={service.name}
                                />
                                <ReviewRow
                                    label="Barber"
                                    value={selectedSlot.barberName}
                                />
                                <ReviewRow
                                    label="Date"
                                    value={formatCalendarDate(date)}
                                />
                                <ReviewRow
                                    label="Time"
                                    value={formatTime(selectedSlot.startAt)}
                                />
                                <ReviewRow
                                    label="Duration"
                                    value={`${service.durationMinutes} minutes`}
                                />
                                <ReviewRow
                                    label="Total"
                                    value={formatPrice(service.price)}
                                    strong
                                />
                            </div>

                            <div className="mt-6">
                                <h3 className="text-sm font-semibold text-foreground">
                                    Customer
                                </h3>
                                <p className="mt-2 text-sm text-muted">
                                    {customer.firstName} {customer.lastName}
                                </p>
                                <p className="mt-1 text-sm text-muted">
                                    {customer.phone}
                                </p>
                                {customer.email && (
                                    <p className="mt-1 text-sm text-muted">
                                        {customer.email}
                                    </p>
                                )}
                            </div>

                            <p className="mt-7 text-xs leading-6 text-muted">
                                By confirming, you are submitting this appointment request to The Upper Hand Salon.
                                Your booking status will be shown in the confirmation.
                            </p>
                        </div>
                    )}

                    {/* STEP 6: CONFIRMATION */}
                    {step === 5 && appointment && (
                        <div className="py-12 text-center">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand/10 text-brand">
                                <CheckCircle2 size={34} />
                            </div>

                            <h2 className="mt-7 font-[var(--font-playfair)] text-3xl text-foreground">
                                Appointment received.
                            </h2>

                            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted">
                                Thank you, {customer.firstName}. Your appointment request has been submitted.
                                Keep your booking reference for future enquiries.
                            </p>

                            <div className="mx-auto mt-8 max-w-sm border border-border bg-background p-6">
                                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted">
                                    Booking reference
                                </p>

                                <p className="mt-3 break-all text-xl font-semibold tracking-wider text-brand">
                                    {appointment.bookingReference}
                                </p>

                                <div className="mt-5 border-t border-border pt-5 text-left">
                                    <ReviewRow
                                        label="Service"
                                        value={service.name}
                                    />
                                    <ReviewRow
                                        label="Date"
                                        value={formatAppointmentDate(appointment.startAt)}
                                    />
                                    <ReviewRow
                                        label="Time"
                                        value={formatTime(appointment.startAt)}
                                    />
                                    <ReviewRow
                                        label="Status"
                                        value={appointment.status}
                                    />
                                </div>
                            </div>

                            <Link
                                href="/"
                                className="mt-8 inline-flex items-center justify-center gap-2 bg-brand px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
                            >
                                Back to homepage
                                <ArrowRight size={16} />
                            </Link>
                        </div>
                    )}

                    {step !== 5 && (
                        <div className="mt-10 flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
                            <button
                                type="button"
                                onClick={goBack}
                                disabled={step === 0}
                                className="inline-flex items-center justify-center gap-2 py-3 text-sm font-semibold text-muted transition-colors hover:text-brand disabled:invisible"
                            >
                                <ArrowLeft size={16} />
                                Back
                            </button>

                            {step < 4 ? (
                                <button
                                    type="button"
                                    onClick={goNext}
                                    disabled={
                                        (step === 0 && loadingBarbers) ||
                                        (step === 2 && (!selectedSlot || loadingSlots))
                                    }
                                    className="inline-flex items-center justify-center gap-3 bg-brand px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    Continue
                                    <ArrowRight size={16} />
                                </button>
                            ) : (
                                <button
                                    type="button"
                                    onClick={submitBooking}
                                    disabled={submitting}
                                    className="inline-flex items-center justify-center gap-3 bg-brand px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {submitting ? (
                                        <>
                                            <LoaderCircle size={17} className="animate-spin" />
                                            Confirming...
                                        </>
                                    ) : (
                                        <>
                                            Confirm appointment
                                            <ArrowRight size={16} />
                                        </>
                                    )}
                                </button>
                            )}
                        </div>
                    )}
                </section>

                <aside className="h-fit border border-border bg-white p-6 lg:sticky lg:top-28">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                        Your appointment
                    </p>

                    <h2 className="mt-3 font-[var(--font-playfair)] text-2xl text-foreground">
                        Booking summary
                    </h2>

                    <div className="mt-6 space-y-5">
                        <SummaryItem
                            icon={<Scissors size={17} />}
                            label="Service"
                            value={service.name}
                        />

                        <SummaryItem
                            icon={<UserRound size={17} />}
                            label="Barber"
                            value={
                                selectedSlot?.barberName ||
                                selectedBarber?.name ||
                                "Any available barber"
                            }
                        />

                        <SummaryItem
                            icon={<CalendarDays size={17} />}
                            label="Date"
                            value={selectedSlot ? formatCalendarDate(date) : "Not selected"}
                        />

                        <SummaryItem
                            icon={<Clock3 size={17} />}
                            label="Time"
                            value={
                                selectedSlot
                                    ? formatTime(selectedSlot.startAt)
                                    : "Not selected"
                            }
                        />
                    </div>

                    <div className="mt-7 border-t border-border pt-5">
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-muted">
                                Service total
                            </span>
                            <span className="text-xl font-semibold text-foreground">
                                {formatPrice(service.price)}
                            </span>
                        </div>

                        <p className="mt-3 text-xs leading-5 text-muted-light">
                            Payment arrangements will be confirmed by the salon.
                        </p>
                    </div>
                </aside>
            </div>
        </div>
    );
}

function ReviewRow({
    label,
    value,
    strong = false,
}: {
    label: string;
    value: string;
    strong?: boolean;
}) {
    return (
        <div className="flex items-start justify-between gap-4 py-4">
            <span className="text-sm text-muted">{label}</span>
            <span
                className={`text-right text-sm ${strong
                        ? "font-semibold text-brand"
                        : "font-medium text-foreground"
                    }`}
            >
                {value}
            </span>
        </div>
    );
}

function SummaryItem({
    icon,
    label,
    value,
}: {
    icon: React.ReactNode;
    label: string;
    value: string;
}) {
    return (
        <div className="flex gap-3">
            <div className="mt-0.5 text-brand">{icon}</div>
            <div className="min-w-0">
                <p className="text-xs text-muted-light">{label}</p>
                <p className="mt-1 break-words text-sm font-medium text-foreground">
                    {value}
                </p>
            </div>
        </div>
    );
}