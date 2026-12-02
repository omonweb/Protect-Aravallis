import { defineField, defineType } from "sanity";

export const officialLetter = defineType({
  name: "officialLetter",
  title: "Official Letter",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      description: "Document or card title shown on the site.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "coverImage",
      title: "Cover Image (Optional)",
      type: "image",
      description: "Optional cover / preview image (PNG, JPG, or WebP).",
      options: {
        accept: "image/png,image/jpeg,image/webp",
        hotspot: true,
      },
    }),
    defineField({
      name: "pdfFile",
      title: "PDF Document",
      type: "file",
      description:
        "PRIVACY CHECK: Review and redact any personal contact details before publishing.",
      options: {
        accept: "application/pdf",
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "displayOrder",
      title: "Display Order",
      type: "number",
      initialValue: 0,
    }),
  ],
  orderings: [
    {
      title: "Display Order",
      name: "displayOrderAsc",
      by: [
        { field: "displayOrder", direction: "asc" },
        { field: "_createdAt", direction: "desc" },
      ],
    },
  ],
  preview: {
    select: {
      title: "title",
      media: "coverImage",
    },
  },
});
