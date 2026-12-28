import { z } from "zod";



// Create Record
export const createRecordBodySchema = z.strictObject({
    tableId:z.string().trim().min(1),
    teamId : z.string().trim().min(1)
});

export const getRecordParamsSchema = z.strictObject({
    tableId:z.string().trim().min(1),
});

export const getRecordBodySchema = z.strictObject({
    tableId:z.string().trim().min(1),
});


// Update Record
export const updateRecordParamsSchema = z.strictObject({
    recordId : z.string().trim().min(1),
    columnId:z.string().trim().min(1)
});

export const updateRecordBodySchema = z.strictObject({
     value : z.string().trim().min(1)
});

// Delete Record
export const deleteRecordParamsSchema = z.strictObject({
    recordId : z.string().trim().min(1),
    tableId : z.string().trim().min(1)

});