import mongoose from "mongoose";

// Kept in the database, not in memory: on Vercel each request can reach a
// different server instance, so an in-memory OTP is often not found again.
const emailOtpSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  otpHash: { type: String, default: null },
  attempts: { type: Number, default: 0 },
  // Set once the OTP is entered correctly; allows one password reset.
  verified: { type: Boolean, default: false },
  expiresAt: { type: Date, required: true, index: { expires: 0 } },
});

export const EmailOtp = mongoose.model("EmailOtp", emailOtpSchema);
