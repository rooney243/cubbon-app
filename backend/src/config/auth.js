import "dotenv/config";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { admin } from "better-auth/plugins";
import nodemailer from "nodemailer";
import { prisma } from "./prisma.js";

// إعداد مرسل البريد عبر Gmail
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER, // بريدك في Gmail
    pass: process.env.GMAIL_APP_PASSWORD, // الرمز المكون من 16 حرفاً
  },
});

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,

  trustedOrigins: [
    "http://localhost:3000",
    "https://cubbon-app.netlify.app",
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
        await transporter.sendMail({
          from: `"Cubbon App" <${process.env.GMAIL_USER}>`,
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
        });
      } catch (error) {
        console.error("Nodemailer Error:", error);
      }
    },
  },
});
