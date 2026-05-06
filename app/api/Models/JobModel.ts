import mongoose, { Schema, Document } from "mongoose";
import User from "./userModel";

export interface IJob extends Document {
  title: string;
  company: string;
  location?: string;



 

  // 🔥 for external API jobs (cron jobs)
  source?: string;
  externalId?: string;
  url:string;
  logo:string;
}

const jobSchema = new Schema<IJob>(
  {
    title: { type: String, required: true },
    company: { type: String, required: true },
    location: { type: String },

   

   
    logo:{type:String,required:true},
    url:{type:String,required:true},

    // 🌐 external job tracking
    source: { type: String }, // e.g. "remotive", "jsearch"
    externalId: { type: String }, // to avoid duplicates
  },
  { timestamps: true }
);

// 🔥 prevent model overwrite in Next.js
const Job =
  mongoose.models.Job || mongoose.model<IJob>("Job", jobSchema);

export default Job;