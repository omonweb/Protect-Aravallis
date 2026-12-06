import * as XLSX from "xlsx";

export interface LegacySupporterRow {
  id: string;
  name: string;
  location: string;
  searchText: string;
}

export interface LegacyParsedSupportersResult {
  supporters: LegacySupporterRow[];
  totalCount: number;
}

const EMPTY_RESULT: LegacyParsedSupportersResult = {
  supporters: [],
  totalCount: 0,
};

function cleanCellText(value: unknown): string {
  if (value === null || value === undefined) return "";
  return String(value).trim().replace(/\s+/g, " ");
}

function isRowNonEmpty(row: unknown): boolean {
  return Array.isArray(row) && row.some((cell) => cleanCellText(cell) !== "");
}

function computeLocation(city: string, state: string, country: string): string {
  const isIndia = country === "" || country.toLowerCase() === "india";
  if (isIndia) {
    if (city && state && city.toLowerCase() === state.toLowerCase()) {
      return city;
    }
    return [city, state].filter(Boolean).join(", ");
  }

  return [city, country].filter(Boolean).join(", ");
}

/**
 * Parses an Excel (.xlsx/.xls) or CSV buffer into a privacy-safe list of supporters.
 * Strictly reads only Name/Full Name, City/Town/District, State, and Country columns.
 */
export function parseSupportersBuffer(
  input: ArrayBuffer | Uint8Array | Buffer | null | undefined
): LegacyParsedSupportersResult {
  if (!input) {
    return EMPTY_RESULT;
  }

  try {
    const bytes =
      input instanceof ArrayBuffer
        ? new Uint8Array(input)
        : new Uint8Array(input.buffer, input.byteOffset, input.byteLength);

    if (bytes.byteLength === 0) {
      return EMPTY_RESULT;
    }

    const workbook = XLSX.read(bytes, {
      type: "array",
      cellDates: false,
      bookProps: false,
      bookSheets: false,
    });
    if (!workbook || !Array.isArray(workbook.SheetNames) || workbook.SheetNames.length === 0) {
      return EMPTY_RESULT;
    }

    let firstNonEmptyRows: unknown[][] | null = null;

    for (const sheetName of workbook.SheetNames) {
      const sheet = workbook.Sheets[sheetName];
      if (!sheet || !sheet["!ref"]) continue;

      const rows = XLSX.utils.sheet_to_json<unknown[]>(sheet, {
        header: 1,
        defval: "",
      });

      if (rows.some((row) => isRowNonEmpty(row))) {
        firstNonEmptyRows = rows;
        break;
      }
    }

    if (!firstNonEmptyRows || firstNonEmptyRows.length === 0) {
      return EMPTY_RESULT;
    }

    const headerRow = firstNonEmptyRows[0];
    if (!Array.isArray(headerRow)) {
      return EMPTY_RESULT;
    }

    let nameIdx = -1;
    let cityIdx = -1;
    let stateIdx = -1;
    let countryIdx = -1;

    for (let col = 0; col < headerRow.length; col++) {
      const header = cleanCellText(headerRow[col]).toLowerCase();
      if (!header) continue;

      if (nameIdx === -1 && (header === "name" || header === "full name")) {
        nameIdx = col;
      } else if (
        cityIdx === -1 &&
        (header === "city" || header === "town" || header === "district")
      ) {
        cityIdx = col;
      } else if (stateIdx === -1 && header === "state") {
        stateIdx = col;
      } else if (countryIdx === -1 && header === "country") {
        countryIdx = col;
      }
    }

    if (nameIdx === -1) {
      return EMPTY_RESULT;
    }

    const supporters: LegacySupporterRow[] = [];
    const seen = new Set<string>();

    for (let rowIdx = 1; rowIdx < firstNonEmptyRows.length; rowIdx++) {
      const row = firstNonEmptyRows[rowIdx];
      if (!Array.isArray(row)) continue;

      const name = cleanCellText(row[nameIdx]);
      if (!name) continue;

      const city = cityIdx !== -1 ? cleanCellText(row[cityIdx]) : "";
      const state = stateIdx !== -1 ? cleanCellText(row[stateIdx]) : "";
      const country = countryIdx !== -1 ? cleanCellText(row[countryIdx]) : "";

      const location = computeLocation(city, state, country);
      const dedupeKey = `${name}\u0000${location}`;
      if (seen.has(dedupeKey)) continue;
      seen.add(dedupeKey);

      const searchText = [name, city, state, country]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      supporters.push({
        id: `supporter-${supporters.length + 1}`,
        name,
        location,
        searchText,
      });
    }

    return {
      supporters,
      totalCount: supporters.length,
    };
  } catch {
    return EMPTY_RESULT;
  }
}
