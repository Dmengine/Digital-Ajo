import mongoose from "mongoose";

export type KycTier = 1 | 2 | 3;

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    password: { type: String, required: true, select: false },
    username: { type: String, unique: true, required: true, lowercase: true, trim: true },
    kycTier: { type: Number, enum: [1, 2, 3], default: 1 },
    reliabilityScore: { type: Number, default: 100, min: 0, max: 100 },
    completedAjoCycles: { type: Number, default: 0, min: 0 },
    missedPaymentsCount: { type: Number, default: 0, min: 0 },
    defaultedPaymentsCount: { type: Number, default: 0, min: 0 },
    isRestricted: { type: Boolean, default: false },
    restrictionReason: { type: String, trim: true, maxlength: 500 },
    restrictedUntil: { type: Date },
    isFlagged: { type: Boolean, default: false },
    flagReason: { type: String, trim: true, maxlength: 500 },
    tokenVersion: { type: Number, default: 0, min: 0 },
    basicKycCompleted: { type: Boolean, default: false },
    profileImage: { type: String },
    bankAccount: {
      accountNumber: { type: String },
      bankName: { type: String },
      bankCode: { type: String },
      accountName: { type: String },
      confirmedAt: { type: Date },
    },
    phoneVerification: {
      verified: { type: Boolean, default: false },
      otpCodeHash: { type: String, select: false },
      otpExpiresAt: { type: Date },
      lastSentAt: { type: Date },
      verifiedAt: { type: Date },
    },
    kycProfile: {
      identityVerified: { type: Boolean, default: false },
      identityType: { type: String, enum: ["bvn", "nin"] },
      identityLast4: { type: String },
      verifiedBankAccountName: { type: String },
      detailsSubmittedAt: { type: Date },
    },
    consentAcceptedAt: { type: Date },
  },
  { timestamps: true }
);

userSchema.set("toJSON", {
  transform: (_doc, ret) => {
    const o = ret as Record<string, unknown>;
    delete o.password;
    delete o.__v;
    if (o.phoneVerification && typeof o.phoneVerification === "object") {
      delete (o.phoneVerification as Record<string, unknown>).otpCodeHash;
      delete (o.phoneVerification as Record<string, unknown>).otpExpiresAt;
    }
    return o;
  },
});

export const UserModel = mongoose.model("User", userSchema);
