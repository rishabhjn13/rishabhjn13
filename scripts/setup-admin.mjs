import { TOTP, Secret } from "otpauth";
import bcrypt from "bcryptjs";
import crypto from "crypto";

const password = process.argv[2];
if (!password) {
  console.error("Usage: node scripts/setup-admin.mjs \"your-strong-password\"");
  process.exit(1);
}

const hash = await bcrypt.hash(password, 12);
const secret = new Secret({ size: 20 });
const sessionSecret = crypto.randomBytes(32).toString("hex");

const totp = new TOTP({
  issuer: "Rishabh Portfolio",
  label: "admin",
  algorithm: "SHA1",
  digits: 6,
  period: 30,
  secret,
});

console.log("\nAdd these to .env.local and Vercel (DO NOT commit to Git):");
console.log(`ADMIN_PASSWORD_HASH="${hash}"`);
console.log(`ADMIN_TOTP_SECRET="${secret.base32}"`);
console.log(`ADMIN_SESSION_SECRET="${sessionSecret}"`);
console.log("\nManual setup key for Authenticator app:", secret.base32);
console.log("Or use this otpauth URI:", totp.toString());
