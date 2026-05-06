import nodemailer from "nodemailer";

export const sendEmail = async (
  toMail: string,
  link: string,
  type: "verify" | "reset"
) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    });

    const subject =
      type === "verify"
        ? "Verify Your Email"
        : "Reset Your Password";

    const title =
      type === "verify"
        ? "Verify Your Email Address"
        : "Reset Your Password";

    const buttonText =
      type === "verify" ? "Verify Email" : "Reset Password";

    const mailOptions = {
      from: `"Job Tracker" <${process.env.EMAIL_USER}>`,
      to: toMail,
      subject,
      text: `${title}: ${link}`,
      html: `
        <h2>${title}</h2>
        <p>Please click below:</p>

        <a href="${link}"
           style="padding:10px 15px;background:#007bff;color:#fff;text-decoration:none;border-radius:5px;">
           ${buttonText}
        </a>

        <p>This link will expire soon.</p>
      `,
    };

    const info = await transporter.sendMail(mailOptions);

    return {
      success: true,
      messageId: info.messageId,
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message,
    };
  }
};