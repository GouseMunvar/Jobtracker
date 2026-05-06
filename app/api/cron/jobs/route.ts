import { NextResponse } from "next/server";
import connectDB from "@/app/api/db";
import Job from "@/app/api/Models/JobModel";

export async function GET(req: Request) {
  try {
    const now = new Date().toISOString();

    // ✅ Detect if request is from Vercel Cron
    const isCron = req.headers.get("x-vercel-cron") === "1";

    console.log(
      isCron ? "⏰ CRON STARTED at:" : "👨‍💻 MANUAL HIT at:",
      now
    );

    await connectDB();
    console.log("✅ DB Connected");

    const res = await fetch(
      "https://remotive.com/api/remote-jobs?search=developer"
    );

    console.log("🌐 API Called");

    const data = await res.json();
    const jobs = data.jobs || [];

    console.log(`📦 Jobs fetched: ${jobs.length}`);

    if (jobs.length > 0) {
      console.log("🔍 Sample Job:", jobs[0].title);
    }

    console.log(
      isCron ? "⏰ CRON COMPLETED" : "👨‍💻 MANUAL COMPLETED",
      new Date().toISOString()
    );

    return NextResponse.json({
      success: true,
      triggeredBy: isCron ? "cron" : "manual",
      message: "All jobs synced successfully",
      count: jobs.length,
      time: now,
    });
  } catch (error: any) {
    console.error("🔴 ERROR:", error.message);

    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}