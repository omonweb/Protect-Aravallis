import { describe, it, expect } from "vitest";
import { schemaTypes } from "../schemaTypes";
import { officialLetter } from "../schemaTypes/officialLetter";
import { citizenAppeal } from "../schemaTypes/citizenAppeal";
import { siteSettings } from "../schemaTypes/siteSettings";

describe("Sanity Schemas Unit Tests", () => {
  it("registers officialLetter alongside citizenAppeal in schemaTypes", () => {
    const names = schemaTypes.map((schema) => schema.name);
    expect(names).toContain("officialLetter");
    expect(names).toContain("citizenAppeal");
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

  it("defines simplified citizenAppeal schema with title, coverImage, pdfFile, and displayOrder", () => {
    expect(citizenAppeal.name).toBe("citizenAppeal");
    const fieldNames = citizenAppeal.fields.map((f) => f.name);
    expect(fieldNames).toEqual(["title", "coverImage", "pdfFile", "displayOrder"]);

    const coverField = citizenAppeal.fields.find((f) => f.name === "coverImage");
    const pdfField = citizenAppeal.fields.find((f) => f.name === "pdfFile");

    expect(coverField?.type).toBe("image");
    expect(coverField?.options).toMatchObject({ hotspot: true });
    expect(pdfField?.type).toBe("file");
    expect(pdfField?.options).toMatchObject({ accept: "application/pdf" });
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
