import { defineField, defineType } from "sanity";

export const citizenVideo = defineType({
  name: "citizenVideo",
  title: "Citizen Video",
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
      name: "contributorName",
      title: "Contributor Name",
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
      name: "region",
      title: "Region",
      type: "reference",
      to: [{ type: "region" }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "coordinates",
      title: "GPS Coordinates (e.g. 28.4595° N, 77.0266° E)",
      type: "string",
    }),
    defineField({
      name: "recordedAt",
      title: "Recorded At (e.g. 18 NOV 2026 · 08:14 IST)",
      type: "string",
    }),
    defineField({
      name: "quote",
      title: "Quote / Statement",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.max(180),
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
      title: "contributorName",
      subtitle: "city",
    },
  },
});
