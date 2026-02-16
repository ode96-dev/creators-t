import z from "zod";

export const productSchema = z.object({
    name: z
        .string()
        .min(3, "Name must be at least 3 characters")
        .max(120, "Name must be less than 120 characters")
        .trim(),

    slug: z
        .string()
        .min(3, "Slug must be at least 3 characters")
        .max(140, "Slug must be less than 140 characters")
        .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
            message: "Slug must be lowercase and only contain letters, numbers, and hyphens",
        }),

    tagline: z
        .string()
        .min(5, "Tagline is too short")
        .max(100, "Tagline must be under 100 characters")
        .trim(),

    websiteUrl: z
        .url("Please enter a valid URL (e.g., https://example.com)")
        .trim(),

    description: z
        .string()
        .min(20, "Please provide a more detailed description (min 20 chars)")
        .max(2000, "Description is too long"),

    tags: z
        .string()
        .min(1, "Please enter at least one tag")
        .transform((val) => val.split(",").map((tag) => tag.trim().toLowerCase())),
});

export type ProductInput = z.infer<typeof productSchema>;