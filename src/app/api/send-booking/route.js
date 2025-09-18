import nodemailer from "nodemailer";

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      page = "unknown",
      type = "",
      payload = {},
      contact = {},
      replyTo,
    } = body || {};

    // Configure mail transporter
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true", // true = SSL, false = STARTTLS
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const toEmail = process.env.BOOKINGS_TO || "shibilmuhammad678@gmail.com";

    // Convert payload object into table rows
    const payloadRows = Object.entries(payload)
      .map(
        ([key, value]) =>
          `<tr>
            <td style="padding:6px 12px;border:1px solid #ddd;"><b>${key}</b></td>
            <td style="padding:6px 12px;border:1px solid #ddd;">${value}</td>
          </tr>`
      )
      .join("");

    // Email body in HTML
    const html = `
      <h2>🆕 New Booking Request</h2>
      <p><b>Page:</b> ${page}</p>
      <p><b>Type:</b> ${type}</p>

      <h3>📞 Contact Details</h3>
      <ul>
        <li><b>Name:</b> ${contact.name || "-"}</li>
        <li><b>Email:</b> ${contact.email || "-"}</li>
        <li><b>Phone:</b> ${contact.phone || "-"}</li>
        <li><b>Notes:</b> ${contact.notes || "-"}</li>
      </ul>

      <h3>📝 Booking Details</h3>
      <table style="border-collapse:collapse;border:1px solid #ddd;">
        ${payloadRows || "<tr><td>No details</td></tr>"}
      </table>
    `;

    // Send email
    await transporter.sendMail({
      from: `Bookings <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
      to: toEmail,
      subject: `New booking request - ${page} - ${type}`,
      html,
      replyTo: replyTo || contact.email || undefined,
    });

    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  } catch (err) {
    console.error("send-booking error", err);
    return new Response(JSON.stringify({ ok: false, error: String(err) }), {
      status: 500,
    });
  }
}
