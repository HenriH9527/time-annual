import { auth } from "../src/lib/auth"; // Need to use relative path depending on execution directly
import crypto from "crypto";

if (!globalThis.crypto) {
  globalThis.crypto = crypto.webcrypto as any;
}

async function setup() {

  const email = process.env.ADMIN_EMAIL || "admin@example.com";
  const password = process.env.ADMIN_PASSWORD || "admin2026";
  const name = "Administrator";

  console.log(`Creating admin user: ${email}`);

  try {
    const user = await auth.api.signUpEmail({
      body: {
        email,
        password,
        name,
      }
    });

    console.log("Successfully created admin user!");
    console.log("Email:", email);
    console.log("Password:", password);
  } catch (error) {
    console.error("Failed to create admin:", error);
  }
}

setup();
