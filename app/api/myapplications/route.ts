import { NextResponse, NextRequest } from "next/server";
import connectDB from "../db";
import UserJob from "../Models/UserJobModel";


// CREATE
export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const { userId, jobId, status } = await request.json();

    const notes = "You visited the job posting";

    const userJob = await UserJob.create({
      userId,
      jobId,
      status,
      notes,
    });

    return NextResponse.json({
      message: "Application status created",
      userJob,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to create application" },
      { status: 500 }
    );
  }
}

// UPDATE
export async function PUT(request: NextRequest) {
  try {
    await connectDB();

    const { userId, jobId, status, notes } = await request.json();

    const userJob = await UserJob.findOneAndUpdate(
      { userId, jobId },
      { status, notes },
      { new: true }
    );

    return NextResponse.json({
      message: "Application updated",
      userJob,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to update application" },
      { status: 500 }
    );
  }
}

// GET USER APPLICATIONS
