#!/usr/bin/env node
// Creates the admin login for the KDC website.
// Usage: npm run admin:setup
// Prints four environment variables. Add them to .env.local (local) or to the hosting
// provider's environment settings (e.g. Vercel → Project → Settings → Environment Variables).
import { randomBytes, scryptSync } from "node:crypto";
import { createInterface } from "node:readline";

const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
const ask = (q, hidden = false) =>
  new Promise((resolve) => {
    if (!hidden) return rl.question(q, resolve);
    // Hide what's typed for passwords.
    const write = rl._writeToOutput.bind(rl);
    rl._writeToOutput = (s) => (s.includes(q) ? write(s) : write(""));
    rl.question(q, (a) => {
      rl._writeToOutput = write;
      process.stdout.write("\n");
      resolve(a);
    });
  });

const username = (await ask("Admin username: ")).trim().toLowerCase();
if (!/^[a-z0-9._@-]{3,64}$/.test(username)) {
  console.error("Use 3–64 letters, numbers, dots, dashes or @.");
  process.exit(1);
}
const password = await ask("Password (min 12 characters): ", true);
const again = await ask("Repeat password: ", true);
rl.close();
if (password !== again) {
  console.error("Passwords don't match.");
  process.exit(1);
}
if (password.length < 12) {
  console.error("Please use at least 12 characters.");
  process.exit(1);
}

const N = 16384;
const r = 8;
const p = 1;
const salt = randomBytes(16);
const hash = scryptSync(password, salt, 64, { N, r, p });
const encoded = ["scrypt", N, r, p, salt.toString("base64"), hash.toString("base64")].join("$");

console.log("\nAdd these to your environment:\n");
console.log(`ADMIN_USERNAME=${username}`);
// Single quotes stop dotenv from expanding the $ separators.
console.log(`ADMIN_PASSWORD_HASH='${encoded}'`);
console.log(`ADMIN_SESSION_SECRET=${randomBytes(32).toString("base64url")}`);
// Encrypts contact enquiries at rest (required when content is stored on Vercel Blob).
console.log(`DATA_ENCRYPTION_KEY=${randomBytes(32).toString("base64")}`);
console.log("\nOn Vercel, paste the hash value without the surrounding quotes.");
console.log("Changing ADMIN_SESSION_SECRET later signs everyone out.");
console.log("Keep DATA_ENCRYPTION_KEY safe and never change it: stored enquiries can only be read with it.\n");
