import { z } from "zod";

const todoId = z.string().min(1);

export const createTodoSchema = z.strictObject({
    body: z.strictObject({
        zone: z.string().trim().min(1).max(100),
        feeder: z.string().trim().min(1).max(100),
        startPoint: z.string().trim().min(1).max(255),
        trid: z.string().trim().min(1).max(100),
        smid: z.string().trim().min(1).max(100),
        enclouser: z.string().trim().min(1).max(100),
        describe: z.string().trim().min(1).max(1000),
        teamId: z.string().min(1)
    })
});

export const updateTodoSchema = z.strictObject({
    params: z.strictObject({
        todoId
    }),
    body: z.strictObject({
        zone: z.string().trim().min(1).max(100).optional(),
        feeder: z.string().trim().min(1).max(100).optional(),
        startPoint: z.string().trim().min(1).max(255).optional(),
        trid: z.string().trim().min(1).max(100).optional(),
        smid: z.string().trim().min(1).max(100).optional(),
        enclouser: z.string().trim().min(1).max(100).optional(),
        describe: z.string().trim().min(1).max(1000).optional(),
        teamId: z.string().min(1).optional()
    }).refine(data => Object.keys(data).length > 0, {
        message: "At least one field is required"
    })
});

export const deleteTodoSchema = z.strictObject({
    params: z.strictObject({
        todoId
    })
});