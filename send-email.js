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
        text: `Hello ${process.env.STUDENT_NAME},\n\nThank you for joining our ${process.env.COURSE_TRACK} track! We are excited to help you achieve your goals.\n\nBest regards,\nConnect Immediately Team`,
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
