import { vi, describe, it, expect, beforeEach, afterEach } from "vitest";
import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { POST, GET } from "@/app/api/revalidate/route";

vi.mock("next/cache", () => ({
  revalidateTag: vi.fn(),
}));

describe("POST /api/revalidate Webhook Unit Tests", () => {
  const originalEnv = process.env.SANITY_REVALIDATE_SECRET;

  beforeEach(() => {
    vi.clearAllMocks();
    process.env.SANITY_REVALIDATE_SECRET = "super-secret-token-123";
  });

  afterEach(() => {
    process.env.SANITY_REVALIDATE_SECRET = originalEnv;
  });

  it("returns 401 if SANITY_REVALIDATE_SECRET is missing from server environment", async () => {
    delete process.env.SANITY_REVALIDATE_SECRET;

    const req = new NextRequest("http://localhost:3000/api/revalidate?secret=super-secret-token-123", {
      method: "POST",
    });

    const res = await POST(req);
    const body = await res.json();

    expect(res.status).toBe(401);
    expect(body.error).toBe("Invalid or missing revalidation secret");
    expect(revalidateTag).not.toHaveBeenCalled();
  });

  it("returns 401 on missing secret in request", async () => {
    const req = new NextRequest("http://localhost:3000/api/revalidate", {
      method: "POST",
    });

    const res = await POST(req);
    const body = await res.json();

    expect(res.status).toBe(401);
    expect(body.error).toBe("Invalid or missing revalidation secret");
    expect(revalidateTag).not.toHaveBeenCalled();
  });

  it("returns 401 on incorrect secret in query param", async () => {
    const req = new NextRequest("http://localhost:3000/api/revalidate?secret=wrong-token", {
      method: "POST",
    });

    const res = await POST(req);
    const body = await res.json();

    expect(res.status).toBe(401);
    expect(body.error).toBe("Invalid or missing revalidation secret");
    expect(revalidateTag).not.toHaveBeenCalled();
  });

  it("returns 200 on valid secret in query param and calls revalidateTag('campaign-data', 'max')", async () => {
    const req = new NextRequest("http://localhost:3000/api/revalidate?secret=super-secret-token-123", {
      method: "POST",
    });

    const res = await POST(req);
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(body.revalidated).toBe(true);
    expect(body.tag).toBe("campaign-data");
    expect(typeof body.now).toBe("number");

    // Next.js 16 2-argument signature
    expect(revalidateTag).toHaveBeenCalledTimes(1);
    expect(revalidateTag).toHaveBeenCalledWith("campaign-data", "max");
  });

  it("returns 200 on valid secret via x-revalidate-secret header and triggers tag revalidation", async () => {
    const req = new NextRequest("http://localhost:3000/api/revalidate", {
      method: "POST",
      headers: {
        "x-revalidate-secret": "super-secret-token-123",
      },
    });

    const res = await POST(req);
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(body.revalidated).toBe(true);
    expect(revalidateTag).toHaveBeenCalledTimes(1);
    expect(revalidateTag).toHaveBeenCalledWith("campaign-data", "max");
  });

  it("handles GET requests equivalently by delegating to POST", async () => {
    const req = new NextRequest("http://localhost:3000/api/revalidate?secret=super-secret-token-123", {
      method: "GET",
    });

    const res = await GET(req);
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(body.revalidated).toBe(true);
    expect(revalidateTag).toHaveBeenCalledWith("campaign-data", "max");
  });
});
