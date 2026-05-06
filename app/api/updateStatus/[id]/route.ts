import { NextResponse } from "next/server";
import UserJob from "../../Models/UserJobModel";

export async function POST(request: Request) {
  const { status, jobId } = await request.json();

  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("id");

  if (!userId) {
    return NextResponse.json(
      { success: false, message: "User ID is required" },
      { status: 400 }
    );
  }

  try {
    const userJob = await UserJob.findOneAndUpdate(
      { userId, jobId },
      {
        status,
        appliedDate: new Date(),
      },
      {
        upsert: true,
        new: true,
      }
    );

    return NextResponse.json({
      success: true,
      message: "Job status updated successfully",
      data: userJob,
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}