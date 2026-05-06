import { NextResponse } from "next/server";
import User from "../Models/userModel";
import bcrypt from "bcrypt"; 
import connectDB from "../db";


export const POST = async (request: Request) => {
  try {
    await connectDB();

    const { name, email, password } = await request.json();

    // check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { message: "User already exists" },
        { status: 400 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    return NextResponse.json({
      message: "User created successfully",
      user,
    });
  } catch (error) {
    return NextResponse.json(
      { message: "Error creating user", error },
      { status: 500 }
    );
  }
};