import { z } from "zod";

export const createTodoSchema = z.object({
  zone: z.string().min(1, "Zone is required"),
  feeder: z.string().min(1, "Feeder is required"),
  startPoint: z.string().min(1, "Start point is required"),
  trid: z.string().min(1, "TRID is required"),
  describe: z.string().min(1, "Description is required"),
  team: z.string().min(1, "Team is required"),
  SMID: z.string().min(1, "SMID is required"),
  Enclouser: z.string().min(1, "Enclouser is required"),
});
