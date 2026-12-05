import { describe, it, expect } from "vitest";
import * as XLSX from "xlsx";
import { parseSupportersBuffer } from "../parseSupporters";

function buildXlsxArrayBuffer(
  sheets: Array<{ name: string; rows: unknown[][] }>
): ArrayBuffer {
  const wb = XLSX.utils.book_new();
  for (const { name, rows } of sheets) {
    const ws = XLSX.utils.aoa_to_sheet(rows);
    XLSX.utils.book_append_sheet(wb, ws, name);
  }
  const out = XLSX.write(wb, { type: "array", bookType: "xlsx" }) as ArrayBuffer;
  return out;
}

describe("parseSupportersBuffer", () => {
  it("formats India rows with explicit 'India' or blank Country as 'City, State'", () => {
    const buffer = buildXlsxArrayBuffer([
      {
        name: "Supporters",
        rows: [
          ["Name", "City", "State", "Country"],
          ["Aarav Sharma", "Jaipur", "Rajasthan", "India"],
          ["Meera Nair", "Gurugram", "Haryana", ""],
          ["Devansh Patel", "", "Gujarat", "INDIA"],
          ["Rituja Kulkarni", "Pune", "", ""],
        ],
      },
    ]);

    const result = parseSupportersBuffer(buffer);
    expect(result.totalCount).toBe(4);
    expect(result.supporters.map((s) => ({ name: s.name, location: s.location }))).toEqual([
      { name: "Aarav Sharma", location: "Jaipur, Rajasthan" },
      { name: "Meera Nair", location: "Gurugram, Haryana" },
      { name: "Devansh Patel", location: "Gujarat" },
      { name: "Rituja Kulkarni", location: "Pune" },
    ]);
    expect(result.supporters[0].searchText).toContain("india");
  });

  it("collapses identical City and State (e.g. Delhi / Delhi) to City only", () => {
    const buffer = buildXlsxArrayBuffer([
      {
        name: "Sheet1",
        rows: [
          ["Full Name", "City", "State", "Country"],
          ["Siddharth Verma", "Delhi", "Delhi", ""],
          ["Tanya Kapoor", "delhi", "DELHI", "India"],
          ["Kavita Rao", "Chandigarh", "Chandigarh", "India"],
        ],
      },
    ]);

    const result = parseSupportersBuffer(buffer);
    expect(result.supporters.map((s) => s.location)).toEqual([
      "Delhi",
      "delhi",
      "Chandigarh",
    ]);
  });

  it("formats non-India rows as 'City, Country' and ignores State", () => {
    const buffer = buildXlsxArrayBuffer([
      {
        name: "Sheet1",
        rows: [
          ["Name", "Town", "State", "Country"],
          ["Rohan Malhotra", "London", "Greater London", "UK"],
          ["Neha Chatterjee", "", "Central Region", "Singapore"],
        ],
      },
    ]);

    const result = parseSupportersBuffer(buffer);
    expect(result.supporters).toEqual([
      {
        id: "supporter-1",
        name: "Rohan Malhotra",
        location: "London, UK",
        searchText: "rohan malhotra london greater london uk",
      },
      {
        id: "supporter-2",
        name: "Neha Chatterjee",
        location: "Singapore",
        searchText: "neha chatterjee central region singapore",
      },
    ]);
  });

  it("strictly ignores and strips extra PII columns such as Email, Phone, and Serial No", () => {
    const buffer = buildXlsxArrayBuffer([
      {
        name: "Sheet1",
        rows: [
          ["Serial No", "NAME", "Email", "Phone", "District", "STATE", "country"],
          [1, "Ananya Sharma", "ananya@example.com", "+91-9876543210", "Sohna", "Haryana", "India"],
        ],
      },
    ]);

    const result = parseSupportersBuffer(buffer);
    expect(result.totalCount).toBe(1);
    const serialized = JSON.stringify(result);
    expect(serialized).not.toContain("ananya@example.com");
    expect(serialized).not.toContain("9876543210");
    expect(result.supporters[0]).toEqual({
      id: "supporter-1",
      name: "Ananya Sharma",
      location: "Sohna, Haryana",
      searchText: "ananya sharma sohna haryana india",
    });
  });

  it("selects the first non-empty worksheet and skips blank sheets", () => {
    const buffer = buildXlsxArrayBuffer([
      { name: "EmptySheet1", rows: [] },
      { name: "WhitespaceSheet", rows: [["   ", ""]] },
      {
        name: "ActualData",
        rows: [
          ["Name", "City", "State"],
          ["Kabir Mehta", "Faridabad", "Haryana"],
        ],
      },
      {
        name: "Sheet4",
        rows: [
          ["Name", "City", "State"],
          ["Should Not Be Read", "Alwar", "Rajasthan"],
        ],
      },
    ]);

    const result = parseSupportersBuffer(buffer);
    expect(result.totalCount).toBe(1);
    expect(result.supporters[0].name).toBe("Kabir Mehta");
  });

  it("skips blank rows, trims and collapses extra whitespace, and deduplicates exact (name, location) preserving order", () => {
    const buffer = buildXlsxArrayBuffer([
      {
        name: "Sheet1",
        rows: [
          ["  Full   Name ", "  City ", " State ", " Country "],
          ["", "Jaipur", "Rajasthan", "India"],
          ["   ", "   ", "   ", "   "],
          ["  Priya   Rathore ", "  Udaipur  ", "  Rajasthan ", " India "],
          ["Priya Rathore", "Udaipur", "Rajasthan", ""],
          ["Priya Rathore", "Alwar", "Rajasthan", "India"],
          ["Vikramjit   Hooda", "Rewari", "Haryana", ""],
        ],
      },
    ]);

    const result = parseSupportersBuffer(buffer);
    expect(result.totalCount).toBe(3);
    expect(result.supporters.map((s) => ({ id: s.id, name: s.name, location: s.location }))).toEqual([
      { id: "supporter-1", name: "Priya Rathore", location: "Udaipur, Rajasthan" },
      { id: "supporter-2", name: "Priya Rathore", location: "Alwar, Rajasthan" },
      { id: "supporter-3", name: "Vikramjit Hooda", location: "Rewari, Haryana" },
    ]);
  });

  it("supports Node Buffer and CSV content", () => {
    const csv = Buffer.from(
      "Name,City,State,Country,Email\nHetal Parmar,Palanpur,Gujarat,India,hetal@example.com\n",
      "utf-8"
    );
    const result = parseSupportersBuffer(csv);
    expect(result.totalCount).toBe(1);
    expect(result.supporters[0]).toEqual({
      id: "supporter-1",
      name: "Hetal Parmar",
      location: "Palanpur, Gujarat",
      searchText: "hetal parmar palanpur gujarat india",
    });
    expect(JSON.stringify(result)).not.toContain("hetal@example.com");
  });

  it("gracefully returns an empty list on corrupt, missing-header, or empty buffers", () => {
    const corruptZip = Buffer.from("PK\x03\x04corrupt-zip-data-that-cannot-parse");
    expect(parseSupportersBuffer(corruptZip)).toEqual({ supporters: [], totalCount: 0 });

    const noNameHeader = buildXlsxArrayBuffer([
      {
        name: "Sheet1",
        rows: [
          ["City", "State"],
          ["Jaipur", "Rajasthan"],
        ],
      },
    ]);
    expect(parseSupportersBuffer(noNameHeader)).toEqual({ supporters: [], totalCount: 0 });

    expect(parseSupportersBuffer(new ArrayBuffer(0))).toEqual({ supporters: [], totalCount: 0 });
    expect(parseSupportersBuffer(null)).toEqual({ supporters: [], totalCount: 0 });
  });
});
