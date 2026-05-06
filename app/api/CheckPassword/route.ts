import User from "../Models/userModel";
import { NextResponse } from "next/server";
import bcrypt from "bcrypt";

export async function POST(request: Request) {
  try {
    const { token, password } = await request.json();

    if (!token || !password) {
      return NextResponse.json(
        { success: false, message: "Token or password missing" },
        { status: 400 }
      );
    }

    const user = await User.findOne({
      passwordResetToken: token,
    });

    if (!user || !user.passwordResetExpiry) {
      return NextResponse.json(
        { success: false, message: "Invalid token" },
        { status: 400 }
      );
    }

    const now = new Date();

    if (user.passwordResetExpiry < now) {
      return NextResponse.json(
        { success: false, message: "Token expired" },
        { status: 400 }
      );
    }

    // 🔐 hash password using bcrypt (NOT bcryptjs)
    const hashedPassword = await bcrypt.hash(password, 10);

    // ✅ update password
    user.password = hashedPassword;

    // 🧹 clear reset fields
    user.passwordResetToken = null;
    user.passwordResetExpiry = null;

    await user.save();

    return NextResponse.json({
      success: true,
      message: "Password updated successfully",
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}