import { z } from "zod";

const userId = z.string().min(1);

export const updateUserProfileSchema = z.strictObject({
    params: z.strictObject({
        userId
    }),
    body: z.strictObject({
        name: z.string().trim().min(2).max(100).optional(),
        image: z.string().url().nullable().optional()
    }).refine(data => Object.keys(data).length > 0, {
        message: "At least one field is required"
    })
});

export const updateUserRoleSchema = z.strictObject({
    params: z.strictObject({
        userId
    }),
    body: z.strictObject({
        role: z.enum(["user", "admin"])
    })
});

export const banUserSchema = z.strictObject({
    params: z.strictObject({
        userId
    }),
    body: z.strictObject({
        banned: z.boolean(),
        banReason: z.string().trim().max(500).nullable().optional(),
        banExpires: z.iso.datetime().nullable().optional()
    })
});