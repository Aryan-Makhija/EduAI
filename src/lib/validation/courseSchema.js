
import { z } from "zod";



export const courseSchema = z.object({
    name: z
        .string()
        .trim()
        .min(3, "Course title must contain at least 3 characters")
        .max(100, "Course title cannot exceed 100 characters"),

    description: z
        .string()
        .trim()
        .max(1000, "Description cannot exceed 1000 characters"),

    noOfChapters: z
        .number()
        .int("Chapter count must be a whole number")
        .min(1, "At least 1 chapter is required")
        .max(20, "Maximum 20 chapters are allowed"),

    level: z.enum([
        "beginner",
        "moderate",
        "advanced"
    ]),

    category: z
        .string()
        .trim()
        .max(50, "Category cannot exceed 50 characters"),

    includeVideo: z.boolean()
});
