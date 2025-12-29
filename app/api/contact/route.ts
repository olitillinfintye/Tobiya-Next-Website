import { NextResponse } from "next/server";

/**
 * POST /api/contact
 * Behaviour:
 * - If SENDGRID_API_KEY is set, send via SendGrid HTTP API (no extra deps).
 * - Else if SMTP env vars exist, attempt to use Nodemailer via dynamic require (eval require) at runtime.
 * - Otherwise return an error indicating SMTP not configured.
 *
 * We avoid a top-level `import nodemailer` so the build does not fail when the package
 * is not installed locally. If Nodemailer is required at runtime but not installed,
 * we return a clear error.
 */
export async function POST(request: Request) {
  try {
    const { name, email, subject, message } = await request.json();

    const CONTACT_TO = process.env.CONTACT_TO_EMAIL || "oliyadtesfaye2020@gmail.com";

    // Prefer SendGrid API (no extra runtime dependency required)
    const SENDGRID_KEY = process.env.SENDGRID_API_KEY;
    if (SENDGRID_KEY) {
      const payload = {
        personalizations: [{ to: [{ email: CONTACT_TO }] }],
        from: { email: email || CONTACT_TO, name: name || "Website visitor" },
        subject: subject || "Website contact",
        content: [
          { type: "text/plain", value: message || "" },
          { type: "text/html", value: `<p>${message || ""}</p><p>From: ${name} &lt;${email}&gt;</p>` },
        ],
      };

      const res = await fetch("https://api.sendgrid.com/v3/mail/send", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${SENDGRID_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const text = await res.text();
        console.error("SendGrid error:", res.status, text);
        return NextResponse.json({ ok: false, error: `SendGrid error: ${res.status}` }, { status: 500 });
      }

      return NextResponse.json({ ok: true });
    }

    // Fallback to SMTP/Nodemailer if SMTP env vars are set
    const SMTP_HOST = process.env.SMTP_HOST;
    const SMTP_PORT = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT, 10) : undefined;
    const SMTP_USER = process.env.SMTP_USER;
    const SMTP_PASS = process.env.SMTP_PASS;

    if (SMTP_HOST && SMTP_PORT && SMTP_USER && SMTP_PASS) {
      // Use eval(require) to avoid bundler static analysis when nodemailer isn't installed
      let nodemailer: any;
      try {
        // eslint-disable-next-line no-eval
        const req: any = eval("require");
        nodemailer = req("nodemailer");
      } catch (e) {
        console.error("Nodemailer not installed:", e);
        return NextResponse.json({ ok: false, error: "Nodemailer not installed" }, { status: 500 });
      }

      const transporter = nodemailer.createTransport({
        host: SMTP_HOST,
        port: SMTP_PORT,
        secure: SMTP_PORT === 465,
        auth: { user: SMTP_USER, pass: SMTP_PASS },
      });

      const mailOptions = {
        from: `${name} <${email}>`,
        to: CONTACT_TO,
        subject: subject || "Website contact",
        text: message || "",
        html: `<p>${message || ""}</p><p>From: ${name} &lt;${email}&gt;</p>`,
      };

      await transporter.sendMail(mailOptions);
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ ok: false, error: "SMTP configuration missing" }, { status: 500 });
  } catch (err: any) {
    console.error("Contact API error:", err);
    return NextResponse.json({ ok: false, error: err?.message || "Unknown error" }, { status: 500 });
  }
}
