import { defineField, defineType } from "sanity";

export const supporterDirectory = defineType({
  name: "supporterDirectory",
  title: "Endorsees / Supporters List",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      initialValue: "Citizens Supporting the Aravallis",
    }),
    defineField({
      name: "spreadsheetFile",
      title: "Spreadsheet File",
      type: "file",
      description:
        "Upload an Excel (.xlsx/.xls) or CSV file with columns: Name, City, State, Country. For India, Country can be 'India' or left blank. Any extra columns (like email or phone) are automatically ignored for privacy.",
      options: {
        accept: ".xlsx,.xls,.csv",
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "lastUpdatedNote",
      title: "Last Updated Note",
      type: "string",
      description: "Optional update label, e.g., Updated December 2026",
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "lastUpdatedNote",
    },
    prepare({ title, subtitle }) {
      return {
        title: title || "Citizens Supporting the Aravallis",
        subtitle: subtitle || "Endorsees / Supporters Spreadsheet",
      };
    },
  },
});
