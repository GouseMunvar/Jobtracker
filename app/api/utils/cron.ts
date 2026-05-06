import { NextResponse } from "next/server";
import connectDB from "../db";
import Job from "../Models/jobModel";

export async function GET() {
  try {
    await connectDB();

    const res = await fetch(
      "https://remotive.com/api/remote-jobs?search=developer"
    );

    const data = await res.json();

    const jobs = data.jobs || [];

    let count = 0;

    for (const j of jobs) {
      if (
        j.candidate_required_location
          ?.toLowerCase()
          .includes("india")
      ) {
        await Job.updateOne(
          { externalId: j.id },
          {
            $setOnInsert: {
              title: j.title,
              company: j.company_name,
              location: j.candidate_required_location,
              status: "applied",
              userId: "system",
              source: "remotive",
              externalId: j.id,
            },
          },
          { upsert: true }
        );

        count++;
      }
    }

    return NextResponse.json({
      success: true,
      message: "Jobs fetched manually",
      inserted: count,
    });
  } catch (err: any) {
    return NextResponse.json({
      success: false,
      error: err.message,
    });
  }
}