import { defineField, defineType } from "sanity";

export const demoVideo = defineType({
  name: "demoVideo",
  title: "Demo Video",
  type: "document",
  fields: [
    defineField({
      name: "video",
      title: "Video File (MP4 only, max 8 MB)",
      type: "file",
      options: {
        accept: "video/mp4",
      },
      validation: (Rule) =>
        Rule.required().custom(async (file, context) => {
          if (!file?.asset?._ref) return true;
          try {
            const client = context.getClient({ apiVersion: "2024-01-01" });
            const asset = await client.fetch<{ size?: number; mimeType?: string }>(
              `*[_id == $id][0]{ size, mimeType }`,
              { id: file.asset._ref }
            );
            if (asset) {
              if (asset.mimeType && asset.mimeType !== "video/mp4") {
                return "Only MP4 videos (video/mp4) are allowed.";
              }
              if (asset.size && asset.size > 8 * 1024 * 1024) {
                return "Video file size must be 8 MB or less.";
              }
            }
          } catch {
            // pass gracefully if unable to query
          }
          return true;
        }),
    }),
    defineField({
      name: "demoLabel",
      title: "Demo Label (e.g. DEMO 01)",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "title",
      title: "Title / Framing Concept",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "framingTip",
      title: "Framing Tip / Instruction",
      type: "text",
      rows: 2,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "posterTag",
      title: "Poster In Frame Tag (e.g. SAVE ARAVALLI / NOT A 100M NUMBER)",
      type: "string",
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
      subtitle: "demoLabel",
    },
  },
});
