import { NextResponse, NextRequest } from "next/server";
import connectDB from "../../db";
import UserJob from "../../Models/UserJobModel";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
export async function GET(
  request: NextRequest,
  { params }: { params: { userId: string } }
) {
     const session = await getServerSession(authOptions);
  try {
    await connectDB();

    const { userId } = await params;
    console.log(userId,"userId")

    const userJobs = await UserJob.find({ userId,createdAt:{ $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) 
    } }).populate("jobId")
   

    return NextResponse.json({
      message: "Applications fetched",
      userJobs,
      session:session
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch applications" },
      { status: 500 },
     
     
    );
  }
}