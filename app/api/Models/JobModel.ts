import mongoose, { Schema, Document } from "mongoose";
import User from "./userModel";

export interface IJob extends Document {
  title: string;
  company: string;
  location?: string;
  jobId?: string; // for external API jobs



 

 
  url:string;
  logo:string;
  salary:string;
  publishedDate:string;
}

const jobSchema = new Schema<IJob>(
  {
    title: { type: String, required: true },
    company: { type: String, required: true },
    location: { type: String },
    jobId: { type: String }, // for external API jobs

   

    salary:{type:String},
    logo:{type:String,required:true},
    url:{type:String,required:true},
    publishedDate:{type:String},

    // 🌐 external job tracking
   
  },
  { timestamps: true }
);

// 🔥 prevent model overwrite in Next.js
const Job =
  mongoose.models.Job || mongoose.model<IJob>("Job", jobSchema);

export default Job;