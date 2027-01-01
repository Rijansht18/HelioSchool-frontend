import { z } from "zod";

export const heroSlideSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Title is required")
    .max(150, "Title cannot exceed 150 characters"),
  subtitle: z
    .string()
    .trim()
    .min(1, "Subtitle is required")
    .max(150, "Subtitle cannot exceed 150 characters"),
  description: z
    .string()
    .trim()
    .min(1, "Description is required")
    .max(200, "Description cannot exceed 200 characters"),
  tagline: z
    .string()
    .trim()
    .min(1, "Tagline is required")
    .max(100, "Tagline cannot exceed 100 characters"),
  image: z.string().trim().min(1, "Image is required"),
  overlayColor: z
    .string()
    .trim()
    .regex(
      /^rgba?\((\d{1,3},\s*){2}\d{1,3}(,\s*(0|1|0?\.\d+))?\)$/,
      "Overlay color must be a valid rgba/rgb color",
    )
    .default("rgba(0, 0, 0, 0.4)"),
  order: z.coerce.number().int().min(0).optional(),
  isActive: z.boolean().default(true),
});

export const reorderSchema = z.object({
  order: z
    .array(
      z.object({
        id: z.string().min(1),
        order: z.coerce.number().int().min(0),
      }),
    )
    .min(1, "Order array is required"),
});