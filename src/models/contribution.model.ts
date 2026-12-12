import mongoose from "mongoose";

export const CONTRIBUTION_STATUSES = ["pending", "marked_paid", "confirmed", "unpaid", "defaulted"] as const;
export type ContributionStatus = (typeof CONTRIBUTION_STATUSES)[number];

const contributionSchema = new mongoose.Schema(
  {
    amount: { type: Number, required: true, min: 0 },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    recipient: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    groupAjo: { type: mongoose.Schema.Types.ObjectId, ref: "GroupAjo", required: true },
    status: {
      type: String,
      enum: CONTRIBUTION_STATUSES,
      default: "pending",
    },
    cycle: { type: Number, required: true, min: 1 },
    turn: { type: Number, required: true, min: 1 },
    dueAt: { type: Date },
    graceEndsAt: { type: Date },
    markedPaidAt: { type: Date },
    payerReference: { type: String, trim: true, maxlength: 120 },
    confirmedAt: { type: Date },
    confirmedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    unconfirmedAt: { type: Date },
    defaultedAt: { type: Date },
    note: { type: String, trim: true, maxlength: 500 },
    receipt: String,
    statusHistory: [{ status: String, by: String, role: String, at: Date}],
  },
  { timestamps: true }
);

contributionSchema.index({ groupAjo: 1, cycle: 1, user: 1 }, { unique: true });
contributionSchema.index({ status: 1, dueAt: 1 });

export const ContributionModel = mongoose.model("Contribution", contributionSchema);
