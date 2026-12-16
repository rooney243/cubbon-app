import "dotenv/config";

import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { admin } from "better-auth/plugins";
import { prisma } from "./prisma.js";
import { resend } from "./resend.js";

export const auth = betterAuth({
  // Basic Configuration
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,

  // Allowed Origins (تمت إزالة الشرطة المائلة / من النهاية)
  trustedOrigins: [
    "http://localhost:3000",
    "https://cubbon-app.netlify.app",
  ],

  // ضروري جداً لعمل الكوكيز بين Netlify و Render
  advanced: {
    defaultCookieAttributes: {
      sameSite: "none",
      secure: true,
    },
  },

  // Database
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),

  // Email & Password Authentication
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
  },

  plugins: [admin()],

  // Email Verification
  emailVerification: {
    sendOnSignUp: true,
    autoSignInAfterVerification: true,

    sendVerificationEmail: async ({ user, url }) => {
      await resend.emails
        .send({
          from: process.env.RESEND_FROM_EMAIL,
          to: user.email,
          subject: "Verify your email address",

          html: `
            <div>
              <h2>Welcome!</h2>
              <p>Please verify your email address by clicking below:</p>
              <a href="${url}">Verify Email</a>
            </div>
          `,

          text: `Verify your email address: ${url}`,
        })
        .then(({ error }) => {
          if (error) {
            console.error("Resend Error:", error);
          }
        })
        .catch((error) => {
          console.error("Email Error:", error);
        });
    },
  },
});
