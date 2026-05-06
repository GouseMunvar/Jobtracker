import { sendEmail } from "../utils/Nodemailer";
import User from "../Models/userModel";
import { NextResponse } from "next/server";
import connectDB from "../db";
import { v4 as uuidv4 } from "uuid";

export async function POST(request: Request) {
  try {
    await connectDB();

    const { toMail } = await request.json();

    const user = await User.findOne({ email: toMail });

    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 }
      );
    }

    // 🔐 generate token
    const resetToken = uuidv4();

    // ⏳ expiry (10 min)
    const expiry = new Date(Date.now() + 10 * 60 * 1000);

    // 💾 save in DB
    user.passwordResetToken = resetToken;
    user.passwordResetExpiry = expiry;
    await user.save();

    // 🔗 reset link
    const resetLink = `http://localhost:3000/reset-password?token=${resetToken}`;

    // 📧 send email
    await sendEmail(toMail, resetLink, "reset");

    return NextResponse.json({
      success: true,
      message: "Reset email sent successfully",
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}