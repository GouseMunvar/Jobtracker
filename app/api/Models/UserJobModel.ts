import mongoose from "mongoose";
import Job from "./JobModel";

const userJobSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true,
    },

    status: {
      type: String,
      enum: ["applied", "visited"],
     
    },

    appliedDate: {
      type: Date,
      default: Date.now,
    },

    notes: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

userJobSchema.index({ userId: 1, jobId: 1 }, { unique: true });

const UserJob =
  mongoose.models.UserJob || mongoose.model("UserJob", userJobSchema);

export default UserJob;