import mongoose from "mongoose";

const interviewSchema = new mongoose.Schema({
  round: { type: String, required: true, trim: true, maxlength: 80 },
  date: { type: Date, required: true },
  mode: { type: String, enum: ["Online", "In-person", "Phone"], default: "Online" },
  notes: { type: String, trim: true, maxlength: 2000, default: "" },
  outcome: { type: String, enum: ["Pending", "Passed", "Failed", "Rescheduled"], default: "Pending" }
}, { timestamps: true });

const applicationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  company: { type: String, required: true, trim: true, maxlength: 100 },
  role: { type: String, required: true, trim: true, maxlength: 120 },
  location: { type: String, trim: true, maxlength: 120, default: "" },
  jobType: { type: String, enum: ["Full-time", "Internship", "Contract", "Part-time"], default: "Full-time" },
  workMode: { type: String, enum: ["On-site", "Hybrid", "Remote"], default: "On-site" },
  salary: { type: String, trim: true, maxlength: 80, default: "" },
  jobUrl: { type: String, trim: true, maxlength: 500, default: "" },
  status: { type: String, enum: ["Applied", "Shortlisted", "Interview", "Offer", "Rejected", "Withdrawn"], default: "Applied" },
  appliedDate: { type: Date, default: Date.now },
  followUpDate: { type: Date, default: null },
  notes: { type: String, trim: true, maxlength: 3000, default: "" },
  interviews: { type: [interviewSchema], default: [] }
}, { timestamps: true });

applicationSchema.index({ userId: 1, createdAt: -1 });
applicationSchema.index({ userId: 1, status: 1 });

export default mongoose.model("Application", applicationSchema);
