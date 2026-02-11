import nodemailer from "nodemailer"
import "dotenv/config"

export const sendOtpMail = async(email, otp) =>{
    return new Promise((resolve, reject) => {
        try {
            // Validate email credentials are configured
            if (!process.env.MAIL_USER || !process.env.MAIL_PASS) {
                console.error('❌ Email credentials not configured. Check MAIL_USER and MAIL_PASS in .env');
                reject(new Error('Email service not configured'))
                return
            }

            const transporter = nodemailer.createTransport({
                service: 'gmail',
                auth: {
                    user: process.env.MAIL_USER,
                    pass: process.env.MAIL_PASS
                }
            })

            const mailOptions = {
                from: process.env.MAIL_USER,
                to: email,
                subject: 'Password Reset OTP',
                html: `
                    <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f4f4f4;">
                        <div style="background-color: white; padding: 20px; border-radius: 8px; max-width: 600px; margin: auto;">
                            <h2 style="color: #333;">Password Reset Request</h2>
                            <p style="color: #555; font-size: 16px;">Your OTP for password reset is:</p>
                            <p style="background-color: #f0f0f0; padding: 15px; border-radius: 5px; font-size: 24px; font-weight: bold; color: #00a63d; text-align: center; letter-spacing: 2px;">${otp}</p>
                            <p style="color: #888; font-size: 14px;">✓ Valid for 10 minutes</p>
                            <p style="color: #888; font-size: 14px;">If you didn't request this, please ignore this email.</p>
                        </div>
                    </div>
                `
            }

            transporter.sendMail(mailOptions, (error, info) => {
                if (error) {
                    console.error('❌ OTP Email send failed:', error.message);
                    reject(error)
                } else {
                    console.log('✅ OTP Email sent successfully to:', email);
                    resolve({ success: true, messageId: info.messageId })
                }
            })
        } catch (error) {
            console.error('❌ OTP Email configuration error:', error.message);
            reject(error)
        }
    })
}