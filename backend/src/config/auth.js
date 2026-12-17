import "dotenv/config";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { admin } from "better-auth/plugins";
import { prisma } from "./prisma.js";

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,

  trustedOrigins: [
    "http://localhost:3000",
    "https://cubbon-app.netlify.app",
    "    https://cubbon-app.cubonapp.workers.dev/login"

  ],

  advanced: {
    defaultCookieAttributes: {
      sameSite: "none",
      secure: true,
    },
  },

  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),

  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
  },

  plugins: [admin()],

  emailVerification: {
    sendOnSignUp: true,
    autoSignInAfterVerification: true,

    sendVerificationEmail: async ({ user, url }) => {
      try {
        const response = await fetch("https://brevo.com", {
          method: "POST",
          headers: {
            "accept": "application/json",
            "api-key": process.env.BREVO_API_KEY,
            "content-type": "application/json",
          },
          body: JSON.stringify({
            sender: { name: "Cubbon App", email: process.env.GMAIL_USER },
            to: [{ email: user.email }],
            subject: "Verify your email address",
            htmlContent: `
              <div>
                <h2>Welcome!</h2>
                <p>Please verify your email address by clicking below:</p>
                <a href="${url}">Verify Email</a>
              </div>
            `,
          }),
        });

        if (!response.ok) {
          const err = await response.json();
          console.error("Brevo Error:", err);
        }
      } catch (error) {
        console.error("Email Error:", error);
      }
    },
  },
});
