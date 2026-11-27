import { defineField, defineType } from "sanity";

export const citizenAppeal = defineType({
  name: "citizenAppeal",
  title: "Citizen Appeal (HPC)",
  type: "document",
  fields: [
    defineField({
      name: "snapshotImage",
      title: "Appeal Snapshot Image",
      type: "image",
      description:
        "PRIVACY CHECK: Crop or blur the sender's personal email address, phone number, and home address before uploading.",
      options: {
        accept: "image/png,image/jpeg,image/webp",
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "refCode",
      title: "Reference Code (e.g. APP-2026-0142)",
      type: "string",
    }),
    defineField({
      name: "senderName",
      title: "Sender Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "city",
      title: "City, State",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "dateLabel",
      title: "Date Label (e.g. 19 NOV 2026)",
      type: "string",
    }),
    defineField({
      name: "subject",
      title: "Subject Line",
      type: "string",
    }),
    defineField({
      name: "excerpt",
      title: "Excerpt / Short Snippet",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.max(160),
    }),
    defineField({
      name: "isFeatured",
      title: "Feature in Top Carousel",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "publishedAt",
      title: "Published At",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: {
    select: {
      title: "senderName",
      subtitle: "city",
      media: "snapshotImage",
    },
  },
});
