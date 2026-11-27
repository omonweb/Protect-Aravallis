import { defineField, defineType } from "sanity";

export const samplePoster = defineType({
  name: "samplePoster",
  title: "Sample Poster",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Poster Title / Slogan",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "refCode",
      title: "Reference Code (e.g. REF 01 / A4)",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "previewImage",
      title: "Poster Preview Image (PNG/JPG/WebP)",
      type: "image",
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "pdfFile",
      title: "Downloadable PDF File",
      type: "file",
      options: {
        accept: "application/pdf",
      },
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      initialValue: 0,
    }),
  ],
  orderings: [
    {
      title: "Display Order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "refCode",
      media: "previewImage",
    },
  },
});
