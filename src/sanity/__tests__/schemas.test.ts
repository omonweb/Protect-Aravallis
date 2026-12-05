import { describe, it, expect } from "vitest";
import { schemaTypes } from "../schemaTypes";
import { officialLetter } from "../schemaTypes/officialLetter";
import { supporterDirectory } from "../schemaTypes/supporterDirectory";
import { siteSettings } from "../schemaTypes/siteSettings";

describe("Sanity Schemas Unit Tests", () => {
  it("registers officialLetter and supporterDirectory while excluding deprecated citizenAppeal", () => {
    const names = schemaTypes.map((schema) => schema.name);
    expect(names).toContain("officialLetter");
    expect(names).toContain("supporterDirectory");
    expect(names).not.toContain("citizenAppeal");
    expect(names).toContain("siteSettings");
  });

  it("defines simplified officialLetter schema with title, coverImage, pdfFile, and displayOrder", () => {
    expect(officialLetter.name).toBe("officialLetter");
    const fieldNames = officialLetter.fields.map((f) => f.name);
    expect(fieldNames).toEqual(["title", "coverImage", "pdfFile", "displayOrder"]);

    const coverField = officialLetter.fields.find((f) => f.name === "coverImage");
    const pdfField = officialLetter.fields.find((f) => f.name === "pdfFile");

    expect(coverField?.type).toBe("image");
    expect(coverField?.options).toMatchObject({ hotspot: true });
    expect(pdfField?.type).toBe("file");
    expect(pdfField?.options).toMatchObject({ accept: "application/pdf" });
  });

  it("defines supporterDirectory schema with title, spreadsheetFile (.xlsx/.xls/.csv), and lastUpdatedNote", () => {
    expect(supporterDirectory.name).toBe("supporterDirectory");
    expect(supporterDirectory.title).toBe("Endorsees / Supporters List");
    const fieldNames = supporterDirectory.fields.map((f) => f.name);
    expect(fieldNames).toEqual(["title", "spreadsheetFile", "lastUpdatedNote"]);

    const titleField = supporterDirectory.fields.find((f) => f.name === "title");
    const fileField = supporterDirectory.fields.find((f) => f.name === "spreadsheetFile");
    const noteField = supporterDirectory.fields.find((f) => f.name === "lastUpdatedNote");

    expect(titleField?.initialValue).toBe("Citizens Supporting the Aravallis");
    expect(fileField?.type).toBe("file");
    expect(fileField?.options).toMatchObject({ accept: ".xlsx,.xls,.csv" });
    expect(noteField?.type).toBe("string");
  });

  it("includes Instagram Profile URL and X (Twitter) Profile URL in siteSettings", () => {
    const instagramField = siteSettings.fields.find((f) => f.name === "instagramUrl");
    const xField = siteSettings.fields.find((f) => f.name === "xUrl");

    expect(instagramField?.type).toBe("url");
    expect(instagramField?.title).toBe("Instagram Profile URL");
    expect(xField?.type).toBe("url");
    expect(xField?.title).toBe("X (Twitter) Profile URL");
  });
});
