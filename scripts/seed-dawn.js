/**
 * Loads seed-data.json into the ContriPay database for the Project Dawn recording.
 *
 *   node scripts/seed-dawn.js [path/to/seed-data.json] [--allow-remote] [--remove]
 *
 *   --remove        delete the demo data and exit (does not re-create it)
 *
 * Safe to re-run: it only removes the demo users, group, contributions and notifications
 * it created (matched by the @contripay.test emails and the group invite code), then
 * re-creates them with dates relative to "now" so the round is always open.
 * Refuses to run against a non-local database unless you pass --allow-remote.
 */
require("dotenv").config();
const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;

async function main() {
  const fileArg = process.argv.slice(2).find((a) => !a.startsWith("--"));
  const file = fileArg || path.join(__dirname, "..", "seed-data.json");
  const removeOnly = process.argv.includes("--remove");
  const seed = JSON.parse(fs.readFileSync(file, "utf8"));
  const uri = process.env.MONGO_URI;
  if (!uri) throw new Error("MONGO_URI is not set (check your .env)");
  const isLocal = /localhost|127\.0\.0\.1|0\.0\.0\.0/.test(uri);
  if (!isLocal && !process.argv.includes("--allow-remote")) {
    throw new Error("MONGO_URI is not a local database. Use a local DB for recording, or pass --allow-remote.");
  }

  await mongoose.connect(uri);
  const db = mongoose.connection.db;
  const users = db.collection("users");
  const groups = db.collection("groupajos");
  const contributions = db.collection("contributions");
  const notifications = db.collection("notifications");

  // --- clean up a previous run -------------------------------------------------------
  const emails = seed.users.map((u) => u.email);
  const oldUsers = await users.find({ email: { $in: emails } }).project({ _id: 1 }).toArray();
  const oldGroup = await groups.findOne({ inviteCode: seed.group.inviteCode });
  if (oldGroup) await contributions.deleteMany({ groupAjo: oldGroup._id });
  if (oldUsers.length) await notifications.deleteMany({ user: { $in: oldUsers.map((u) => u._id) } });
  await groups.deleteMany({ inviteCode: seed.group.inviteCode });
  await users.deleteMany({ email: { $in: emails } });

  if (removeOnly) {
    console.log(`Removed demo data: ${oldUsers.length} demo users${oldGroup ? `, group "${oldGroup.name}"` : ""}, and their contributions/notifications.`);
    await mongoose.disconnect();
    return;
  }

  // --- users ---------------------------------------------------------------------------
  const now = new Date();
  const passwordHash = await bcrypt.hash(seed.testPassword, 12);
  const idByUsername = {};
  for (const u of seed.users) {
    const _id = new mongoose.Types.ObjectId();
    idByUsername[u.username] = _id;
    await users.insertOne({
      _id,
      name: u.name,
      email: u.email,
      phone: u.phone,
      username: u.username,
      password: passwordHash,
      kycTier: 1,
      reliabilityScore: 100,
      completedAjoCycles: 0,
      missedPaymentsCount: 0,
      defaultedPaymentsCount: 0,
      isRestricted: false,
      isFlagged: false,
      tokenVersion: 0,
      basicKycCompleted: true,
      bankAccount: { ...u.bankAccount, confirmedAt: now },
      phoneVerification: { verified: true, verifiedAt: now },
      kycProfile: { identityVerified: false, verifiedBankAccountName: u.bankAccount.accountName, detailsSubmittedAt: now },
      consentAcceptedAt: now,
      createdAt: now,
      updatedAt: now,
      __v: 0,
    });
  }

  // --- group (active, round 1 open) ----------------------------------------------------
  const g = seed.group;
  const startDate = new Date(now.getTime() + g.startsInDays * DAY);
  const roundDueAt = startDate; // round 1 is due on the start date
  const roundGraceEndsAt = new Date(roundDueAt.getTime() + 48 * HOUR);
  const groupId = new mongoose.Types.ObjectId();
  await groups.insertOne({
    _id: groupId,
    name: g.name,
    description: g.description,
    groupType: g.groupType,
    contributionAmount: g.contributionAmount,
    frequency: g.frequency,
    startDate,
    createdBy: idByUsername[g.adminUsername],
    inviteCode: g.inviteCode,
    status: "active",
    members: seed.users.map((u) => ({ user: idByUsername[u.username], order: u.order, hasReceived: false })),
    joinRequests: [],
    currentRound: 1,
    roundStatus: "active",
    roundDueAt,
    roundGraceEndsAt,
    isCompleted: false,
    createdAt: now,
    updatedAt: now,
    __v: 0,
  });

  // --- round 1 contributions -----------------------------------------------------------
  const recipient = seed.users.find((u) => u.order === 1);
  const adminId = idByUsername[g.adminUsername];
  for (const u of seed.users) {
    const c = u.round1Contribution;
    if (!c) continue; // the recipient does not pay into their own round
    const doc = {
      amount: g.contributionAmount,
      user: idByUsername[u.username],
      recipient: idByUsername[recipient.username],
      groupAjo: groupId,
      status: c.status,
      cycle: 1,
      turn: 1,
      dueAt: roundDueAt,
      graceEndsAt: roundGraceEndsAt,
      createdAt: now,
      updatedAt: now,
      __v: 0,
    };
    if (c.payerReference) doc.payerReference = c.payerReference;
    if (c.markedPaidHoursAgo) {
      doc.markedPaidAt = new Date(now.getTime() - c.markedPaidHoursAgo * HOUR);
      doc.note = "Member says payment was sent";
    }
    if (c.status === "confirmed") {
      doc.confirmedAt = new Date(now.getTime() - c.confirmedHoursAgo * HOUR);
      doc.confirmedBy = adminId;
      doc.note = "Confirmed by group admin";
    }
    await contributions.insertOne(doc);
  }

  console.log(`Seeded group "${g.name}" (${groupId}) with ${seed.users.length} members.`);
  console.log(`Log in with any of these usernames and the password ${seed.testPassword}:`);
  for (const u of seed.users) {
    const role = u.username === g.adminUsername ? "ADMIN" : u.order === 1 ? "round 1 recipient" : `payer (${u.round1Contribution.status})`;
    console.log(`  ${u.username.padEnd(14)} ${role}`);
  }
  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error("Seed failed:", err.message);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
