const nodemailer = require('nodemailer');

async function sendEmail() {
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.GMAIL_USER,
            pass: process.env.GMAIL_APP_PASSWORD,
        },
    });

    const mailOptions = {
        from: process.env.GMAIL_USER,
        to: process.env.RECIPIENT_EMAIL,
        subject: `Welcome to Connect Immediately - ${process.env.COURSE_TRACK} Track`,
        text: `Hello ${process.env.STUDENT_NAME},\n\nThank you for joining our ${process.env.COURSE_TRACK} track! Level up your career with real-world communication confidence! 🚀

Whether you are a recent graduate stepping into the corporate world or a working professional aiming to lead with impact, strong spoken English is the ultimate career accelerator.

We are launching our specialized Introductory English Speaking Classes designed to help you articulate your thoughts clearly, overcome hesitation, and communicate effortlessly in any professional setting.

📌 Secure your spot today: https://task-management-534a5f.netlify.app/.\n\nBest regards,\nConnect Immediately Team`,
    };

    try {
        const info = await transporter.sendMail(mailOptions);
        console.log('Email sent successfully:', info.response);
    } catch (error) {
        console.error('Error sending email:', error);
        process.exit(1);
    }
}

sendEmail();
