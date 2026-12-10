import {z} from "zod";

const emptyToNull = z.literal("").transform(() => null);
const httpsUrl = z.url({ protocol: /^https$/, error: "Le lien doit être une URL en https" }).max(255);

export const ProjectSchema = z.object({
    id: z.number().optional(),
    name: z.string().trim().min(1).max(50),
    git_link: z.union([emptyToNull, httpsUrl, z.null()]).optional(),
    description: z.string().trim().min(1).max(2000),
    live_link: z.union([emptyToNull, httpsUrl, z.null()]).optional(),
    position: z.number().int().optional(),
});

export const ProjectKeyList = Object.keys(ProjectSchema.omit({id: true}).shape)

export type Project = z.infer<typeof ProjectSchema>
