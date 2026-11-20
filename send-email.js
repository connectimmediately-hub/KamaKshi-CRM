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

  const bodyText = `Hello ${studentName},

Level up your career with real-world communication confidence! 🚀

Whether you are a recent graduate stepping into the corporate world or a working professional aiming to lead with impact, strong spoken English is the ultimate career accelerator.

We are launching our specialized Introductory English Speaking Classes designed to help you articulate your thoughts clearly, overcome hesitation, and communicate effortlessly in any professional setting.

📌 Secure your spot today: https://task-management-534a5f.netlify.app/

#CareerGrowth #CommunicationSkills #ProfessionalDevelopment #EnglishLearning #Freshers #WorkingProfessionals`;

  const info = await transporter.sendMail({
    from: `"Connect Immediately" <${gmailUser}>`,
    to: recipientEmail,
    subject: `Connect Immediately - ${courseTrack} Session`,
    text: bodyText,
  });

  console.log("Email sent successfully:", info.messageId);
}

sendEmail().catch((error) => {
  console.error("Failed to send email:", error);
  process.exit(1);
});
