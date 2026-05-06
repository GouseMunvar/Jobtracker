import mongoose, { Schema, Document } from "mongoose";

interface IUser extends Document {
  name: string;
  email: string;
  password: string;

  passwordResetToken?: string;
  passwordResetExpiry?: Date;
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },

    // forgot password flow
    passwordResetToken: { type: String },
    passwordResetExpiry: { type: Date },
  },
  { timestamps: true }
);

// prevent model overwrite in Next.js
const User =
  mongoose.models.User || mongoose.model<IUser>("User", userSchema);

export default User;