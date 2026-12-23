import { z } from "zod";

const mappingId = z.string().min(1);

export const createMappingSchema = z.strictObject({
    body: z.strictObject({
        sourceColumnId: z.string().min(1),
        targetColumnId: z.string().min(1)
    }).refine(
        data => data.sourceColumnId !== data.targetColumnId,
        {
            message: "Source and target columns must be different"
        }
    )
});

export const deleteMappingSchema = z.strictObject({
    params: z.strictObject({
        mappingId
    })
});