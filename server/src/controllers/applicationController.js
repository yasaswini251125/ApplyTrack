import { z } from "zod";
import Application from "../models/Application.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const applicationSchema = z.object({
  company: z.string().trim().min(1).max(100),
  role: z.string().trim().min(1).max(120),
  location: z.string().trim().max(120).optional().default(""),
  jobType: z.enum(["Full-time", "Internship", "Contract", "Part-time"]).optional(),
  workMode: z.enum(["On-site", "Hybrid", "Remote"]).optional(),
  salary: z.string().trim().max(80).optional().default(""),
  jobUrl: z.union([z.string().url().max(500), z.literal("")]).optional().default(""),
  status: z.enum(["Applied", "Shortlisted", "Interview", "Offer", "Rejected", "Withdrawn"]).optional(),
  appliedDate: z.coerce.date().optional(),
  followUpDate: z.union([z.coerce.date(), z.null()]).optional(),
  notes: z.string().trim().max(3000).optional().default("")
});

export const listApplications = asyncHandler(async (req, res) => {
  const filter = { userId: req.user._id };
  if (req.query.status && req.query.status !== "All") filter.status = req.query.status;
  if (req.query.search) {
    const term = String(req.query.search).slice(0, 100);
    filter.$or = [
      { company: { $regex: term, $options: "i" } },
      { role: { $regex: term, $options: "i" } }
    ];
  }
  const applications = await Application.find(filter).sort({ createdAt: -1 });
  res.json({ success: true, count: applications.length, applications });
});

export const getApplication = asyncHandler(async (req, res) => {
  const application = await Application.findOne({ _id: req.params.id, userId: req.user._id });
  if (!application) return res.status(404).json({ success: false, message: "Application not found." });
  res.json({ success: true, application });
});

export const createApplication = asyncHandler(async (req, res) => {
  const parsed = applicationSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ success: false, message: parsed.error.issues[0].message });
  const application = await Application.create({ ...parsed.data, userId: req.user._id });
  res.status(201).json({ success: true, application });
});

export const updateApplication = asyncHandler(async (req, res) => {
  const parsed = applicationSchema.partial().safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ success: false, message: parsed.error.issues[0].message });
  const application = await Application.findOneAndUpdate(
    { _id: req.params.id, userId: req.user._id },
    { $set: parsed.data },
    { new: true, runValidators: true }
  );
  if (!application) return res.status(404).json({ success: false, message: "Application not found." });
  res.json({ success: true, application });
});

export const deleteApplication = asyncHandler(async (req, res) => {
  const application = await Application.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
  if (!application) return res.status(404).json({ success: false, message: "Application not found." });
  res.json({ success: true, message: "Application deleted." });
});

export const addInterview = asyncHandler(async (req, res) => {
  const schema = z.object({
    round: z.string().trim().min(1).max(80),
    date: z.coerce.date(),
    mode: z.enum(["Online", "In-person", "Phone"]).optional(),
    notes: z.string().max(2000).optional(),
    outcome: z.enum(["Pending", "Passed", "Failed", "Rescheduled"]).optional()
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ success: false, message: parsed.error.issues[0].message });

  const application = await Application.findOne({ _id: req.params.id, userId: req.user._id });
  if (!application) return res.status(404).json({ success: false, message: "Application not found." });
  application.interviews.push(parsed.data);
  await application.save();
  res.status(201).json({ success: true, application });
});

export const deleteInterview = asyncHandler(async (req, res) => {
  const application = await Application.findOne({ _id: req.params.id, userId: req.user._id });
  if (!application) return res.status(404).json({ success: false, message: "Application not found." });
  const interview = application.interviews.id(req.params.interviewId);
  if (!interview) return res.status(404).json({ success: false, message: "Interview not found." });
  interview.deleteOne();
  await application.save();
  res.json({ success: true, application });
});

export const dashboardSummary = asyncHandler(async (req, res) => {
  const [total, grouped, upcoming] = await Promise.all([
    Application.countDocuments({ userId: req.user._id }),
    Application.aggregate([
      { $match: { userId: req.user._id } },
      { $group: { _id: "$status", count: { $sum: 1 } } }
    ]),
    Application.find({
      userId: req.user._id,
      "interviews.date": { $gte: new Date() }
    }).select("company role interviews").sort({ "interviews.date": 1 }).limit(8)
  ]);

  const byStatus = Object.fromEntries(grouped.map((item) => [item._id, item.count]));
  const recent = await Application.find({ userId: req.user._id }).sort({ createdAt: -1 }).limit(5);
  res.json({
    success: true,
    summary: {
      total,
      applied: byStatus.Applied || 0,
      shortlisted: byStatus.Shortlisted || 0,
      interview: byStatus.Interview || 0,
      offers: byStatus.Offer || 0,
      rejected: byStatus.Rejected || 0,
      byStatus,
      upcomingInterviews: upcoming.flatMap((app) =>
        app.interviews.filter((item) => new Date(item.date) >= new Date())
          .map((item) => ({ ...item.toObject(), company: app.company, role: app.role, applicationId: app._id }))
      ).sort((a, b) => new Date(a.date) - new Date(b.date)).slice(0, 6),
      recentApplications: recent
    }
  });
});
