import { NextResponse } from "next/server";
import Job from "../Models/JobModel";
import { IJob } from "../Models/JobModel";
import connectDB from "../db";

export async function GET() {
  try {
    await connectDB();

    const res = await fetch("https://remotive.com/api/remote-jobs?search=developer");
    const data = await res.json();
    const jobs = data.jobs || [];

    const jobList: Partial<IJob>[] = jobs.map((job: any) => ({
      jobId: job.id,
      title: job.title,
      location: job.candidate_required_location,
      logo: job.logo,
      url: job.url,
      company: job.company_name,
      salary: job.salary,
      publishedDate: new Date(job.publication_date).toLocaleString("en-IN", {
        year: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      }).replace(",", "")
    }));

    // Avoid duplicates — upsert based on jobId
    const bulkOps = jobList.map((job) => ({
      updateOne: {
        filter: { jobId: job.jobId },
        update: { $set: job },
        upsert: true, // insert if not exists, update if exists
      },
    }));



    await Job.bulkWrite(bulkOps);

    const Jobs = await Job.find()


    return NextResponse.json({
      success: true,
      message: "All jobs synced successfully",
      count: jobs.length,
      jobs: Jobs
    });

  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}