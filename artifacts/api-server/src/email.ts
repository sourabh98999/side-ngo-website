import nodemailer from "nodemailer";
import { db } from "@workspace/db";
import { sql } from "drizzle-orm";

async function getSetting(key: string): Promise<string> {
  try {
    const rows = await db.execute(sql`SELECT value FROM site_settings WHERE key = ${key}`);
    const row = (rows.rows as { value: string }[])[0];
    return row?.value ?? "";
  } catch {
    return "";
  }
}

function createTransport() {
  const host = process.env.SMTP_HOST;
  const port = parseInt(process.env.SMTP_PORT ?? "587");
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) return null;

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
}

export async function sendOrderNotification(order: {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  items: string;
  totalAmount: string | number;
  id?: number;
}) {
  const toEmail = await getSetting("order_notification_email");
  if (!toEmail) return { sent: false, reason: "No order notification email configured" };

  const transport = createTransport();
  if (!transport) return { sent: false, reason: "SMTP not configured" };

  let itemsList = "";
  try {
    const parsed = JSON.parse(order.items);
    itemsList = parsed
      .map((i: any) => `• ${i.name} × ${i.quantity} — ₹${i.price}`)
      .join("\n");
  } catch {
    itemsList = order.items;
  }

  const fromAddr = process.env.SMTP_FROM ?? process.env.SMTP_USER ?? "noreply@sidengoindia.org";

  await transport.sendMail({
    from: `SIDE NGO <${fromAddr}>`,
    to: toEmail,
    subject: `New Order #${order.id ?? "—"} from ${order.fullName}`,
    text: `
New Order Received — SIDE NGO
==============================

Order ID   : ${order.id ?? "—"}
Customer   : ${order.fullName}
Email      : ${order.email}
Phone      : ${order.phone}
Address    : ${order.address}

Items:
${itemsList}

Total Amount : ₹${Number(order.totalAmount).toLocaleString("en-IN")}
==============================
Please log into the admin panel to manage this order.
    `.trim(),
    html: `
<div style="font-family:sans-serif;max-width:600px;margin:auto;border:1px solid #eee;border-radius:12px;overflow:hidden">
  <div style="background:#e25a87;padding:24px;text-align:center">
    <h1 style="color:#fff;margin:0;font-size:22px">New Order — SIDE NGO</h1>
  </div>
  <div style="padding:24px">
    <table style="width:100%;border-collapse:collapse">
      <tr><td style="padding:6px 0;color:#666;width:140px">Order ID</td><td style="padding:6px 0;font-weight:bold">#${order.id ?? "—"}</td></tr>
      <tr><td style="padding:6px 0;color:#666">Customer</td><td style="padding:6px 0;font-weight:bold">${order.fullName}</td></tr>
      <tr><td style="padding:6px 0;color:#666">Email</td><td style="padding:6px 0">${order.email}</td></tr>
      <tr><td style="padding:6px 0;color:#666">Phone</td><td style="padding:6px 0">${order.phone}</td></tr>
      <tr><td style="padding:6px 0;color:#666">Address</td><td style="padding:6px 0">${order.address}</td></tr>
    </table>
    <hr style="margin:16px 0;border:none;border-top:1px solid #eee"/>
    <h3 style="margin:0 0 12px;color:#333">Items Ordered</h3>
    <pre style="background:#f9f9f9;padding:12px;border-radius:8px;font-size:14px">${itemsList}</pre>
    <div style="background:#fdf0f5;border:1px solid #f4c2d6;border-radius:8px;padding:16px;margin-top:16px;text-align:center">
      <span style="font-size:20px;font-weight:bold;color:#e25a87">Total: ₹${Number(order.totalAmount).toLocaleString("en-IN")}</span>
    </div>
  </div>
  <div style="background:#f5f5f5;padding:16px;text-align:center;font-size:12px;color:#999">
    SIDE NGO — 19/564 DDA Flats, Vinaya Bhawan, Madangir, New Delhi 110062
  </div>
</div>
    `.trim(),
  });

  return { sent: true };
}

export async function sendVolunteerNotification(data: {
  name: string;
  email: string;
  phone: string;
  area: string;
  message: string;
}) {
  const toEmail = await getSetting("volunteer_notification_email");
  if (!toEmail) return { sent: false, reason: "No volunteer notification email configured" };

  const transport = createTransport();
  if (!transport) return { sent: false, reason: "SMTP not configured" };

  const fromAddr = process.env.SMTP_FROM ?? process.env.SMTP_USER ?? "noreply@sidengoindia.org";

  await transport.sendMail({
    from: `SIDE NGO <${fromAddr}>`,
    to: toEmail,
    subject: `New Volunteer Application from ${data.name}`,
    text: `
New Volunteer Application — SIDE NGO
======================================

Name    : ${data.name}
Email   : ${data.email}
Phone   : ${data.phone}
Area    : ${data.area}

Message:
${data.message}
======================================
    `.trim(),
    html: `
<div style="font-family:sans-serif;max-width:600px;margin:auto;border:1px solid #eee;border-radius:12px;overflow:hidden">
  <div style="background:#a78bfa;padding:24px;text-align:center">
    <h1 style="color:#fff;margin:0;font-size:22px">New Volunteer Application — SIDE NGO</h1>
  </div>
  <div style="padding:24px">
    <table style="width:100%;border-collapse:collapse">
      <tr><td style="padding:6px 0;color:#666;width:120px">Name</td><td style="padding:6px 0;font-weight:bold">${data.name}</td></tr>
      <tr><td style="padding:6px 0;color:#666">Email</td><td style="padding:6px 0">${data.email}</td></tr>
      <tr><td style="padding:6px 0;color:#666">Phone</td><td style="padding:6px 0">${data.phone}</td></tr>
      <tr><td style="padding:6px 0;color:#666">Area</td><td style="padding:6px 0;font-weight:bold;color:#a78bfa">${data.area}</td></tr>
    </table>
    <hr style="margin:16px 0;border:none;border-top:1px solid #eee"/>
    <h3 style="margin:0 0 8px;color:#333">Their Message</h3>
    <div style="background:#f5f2ff;border-left:4px solid #a78bfa;padding:12px 16px;border-radius:4px;white-space:pre-wrap">${data.message}</div>
  </div>
  <div style="background:#f5f5f5;padding:16px;text-align:center;font-size:12px;color:#999">
    SIDE NGO — 19/564 DDA Flats, Vinaya Bhawan, Madangir, New Delhi 110062
  </div>
</div>
    `.trim(),
  });

  return { sent: true };
}
