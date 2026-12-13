import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
  {
    job: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
    applicant: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    // The employer who owns the job (saved here so it's quick to check access)
    employer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    message: { type: String, trim: true, maxlength: 2000 },
    cv: {
      // The PDF itself. "select: false" = not loaded unless we ask for it
      data: { type: Buffer, required: true, select: false },
      contentType: { type: String, default: "application/pdf" },
      fileName: { type: String, required: true },
      size: Number,
    },
    status: {
      type: String,
      enum: ["Pending", "Reviewed", "Accepted", "Rejected"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

// One person can apply to the same job only once
applicationSchema.index({ job: 1, applicant: 1 }, { unique: true });

export default mongoose.model("Application", applicationSchema);
