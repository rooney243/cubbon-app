import { z } from "zod";


export const createRecordValueSchema = z.strictObject({
    body: z.strictObject({
        recordId: z.string().min(1),
        columnId: z.string().min(1),
        value: z.string().max(10000)
    })
});

export const updateRecordValueSchema = z.strictObject({
    params: z.strictObject({
        recordValueId:z.string().min(1)
    }),
    body: z.strictObject({
        value: z.string().max(10000)
    })
});

export const deleteRecordValueSchema = z.strictObject({
    params: z.strictObject({
        recordValueId:z.string().min(1)
    })
});