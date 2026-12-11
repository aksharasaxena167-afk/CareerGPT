import nodemailer from "nodemailer";

let transporter;

function getTransporter() {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS || !process.env.EMAIL_FROM) {
    throw new Error("Email delivery is not configured. Set SMTP_HOST, SMTP_USER, SMTP_PASS, and EMAIL_FROM.");
  }
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: Number(process.env.SMTP_PORT || 587) === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
    });
  }
  return transporter;
}

export async function sendVerificationEmail(email, name, otp) {
  const mailer = getTransporter();
  await mailer.sendMail({
    from: process.env.EMAIL_FROM,
    to: email,
    subject: "Verify your CareerGPT email",
    text: `Hi ${name}, your CareerGPT verification code is ${otp}. It expires in 10 minutes. If you did not start this registration, you can ignore this email.`,
    html: `<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;color:#172033"><h1 style="color:#16a34a">CareerGPT</h1><p>Hi ${name},</p><p>Use this verification code to finish creating your account:</p><div style="font-size:32px;font-weight:700;letter-spacing:10px;padding:18px 20px;background:#f0fdf4;border-radius:10px;text-align:center;color:#166534">${otp}</div><p>This code expires in <strong>10 minutes</strong>.</p><p style="color:#64748b">If you did not start this registration, you can safely ignore this email.</p></div>`
  });
}
