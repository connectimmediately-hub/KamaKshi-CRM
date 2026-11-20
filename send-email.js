const nodemailer = require("nodemailer");

async function sendEmail() {
  const gmailUser = process.env.GMAIL_USER;
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;
  const recipientEmail = process.env.RECIPIENT_EMAIL || gmailUser;
  const courseTrack = process.env.COURSE_TRACK || "English Speaking";
  const studentName = process.env.STUDENT_NAME || "Learner";

  if (!gmailUser || !gmailAppPassword) {
    throw new Error("Missing GMAIL_USER or GMAIL_APP_PASSWORD environment variable.");
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: gmailUser,
      pass: gmailAppPassword,
    },
  });

  const info = await transporter.sendMail({
    from: `"Connect Immediately" <${gmailUser}>`,
    to: recipientEmail,
    subject: `Connect Immediately - ${courseTrack} Session`,
    text: `Hello ${studentName},\n\nHere is your Connect Immediately ${courseTrack} session update.\n\nBest regards,\nConnect Immediately Team`,
  });

  console.log("Email sent successfully:", info.messageId);
}

sendEmail().catch((error) => {
  console.error("Failed to send email:", error);
  process.exit(1);
});
