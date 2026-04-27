import z from "zod";

export const createCampaignSchema = z.object({
    name: z.string().min(2, "Name is too short").max(16, "Name is too long")
})