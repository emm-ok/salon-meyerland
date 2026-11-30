import { NextResponse } from "next/server";

// export const runtime = "nodejs";

type ContactPayload = {
    name?: string;
    email?: string;
    phone?: string;
    subject?: string;
    message?: string;
    website?: string;
};

function isValidEmail(value: string) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function escapeHtml(value: string) {
    return value.replace(/[&<>"']/g, (character) => {
        const entities: Record<string, string> = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;",
        };

        return entities[character];
    });
}

export async function POST(request: Request) {
    try {
        const body = (await request.json()) as ContactPayload;

        // Silently accept honeypot submissions without sending email.
        if (body.website?.trim()) {
            return NextResponse.json({ success: true });
        }

        const name = body.name?.trim() ?? "";
        const email = body.email?.trim() ?? "";
        const phone = body.phone?.trim() ?? "";
        const subject = body.subject?.trim() ?? "";
        const message = body.message?.trim() ?? "";

        if (
            name.length < 2 ||
            name.length > 100 ||
            !isValidEmail(email) ||
            email.length > 254 ||
            phone.length > 30 ||
            subject.length < 2 ||
            subject.length > 100 ||
            message.length < 10 ||
            message.length > 3000
        ) {
            return NextResponse.json(
                { message: "Please check your details and try again." },
                { status: 400 },
            );
        }

        const apiKey = process.env.RESEND_API_KEY;
        const toEmail = process.env.CONTACT_TO_EMAIL;
        const fromEmail = process.env.CONTACT_FROM_EMAIL;

        if (!apiKey || !toEmail || !fromEmail) {
            console.error("Contact form email environment variables are missing.");

            return NextResponse.json(
                { message: "The contact form is temporarily unavailable." },
                { status: 503 },
            );
        }

        const safeName = escapeHtml(name);
        const safeEmail = escapeHtml(email);
        const safePhone = escapeHtml(phone || "Not provided");
        const safeSubject = escapeHtml(subject);
        const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

        const emailResponse = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${apiKey}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                from: fromEmail,
                to: [toEmail],
                reply_to: email,
                subject: `The Upper Hand Salon enquiry: ${subject}`,
                html: `
          <div style="font-family: Arial, sans-serif; color: #252220; line-height: 1.7;">
            <h2 style="color: #702C3B;">New website enquiry</h2>
            <p><strong>Name:</strong> ${safeName}</p>
            <p><strong>Email:</strong> ${safeEmail}</p>
            <p><strong>Phone:</strong> ${safePhone}</p>
            <p><strong>Subject:</strong> ${safeSubject}</p>
            <hr style="border: 0; border-top: 1px solid #E7E0D7;" />
            <p><strong>Message:</strong></p>
            <p>${safeMessage}</p>
          </div>
        `,
            }),
        });

        if (!emailResponse.ok) {
            const errorDetails = await emailResponse.text();
            console.error("Resend email error:", errorDetails);

            return NextResponse.json(
                { message: "We couldn't send your message. Please try again later." },
                { status: 502 },
            );
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Contact form error:", error);

        return NextResponse.json(
            { message: "Something went wrong. Please try again." },
            { status: 500 },
        );
    }
}