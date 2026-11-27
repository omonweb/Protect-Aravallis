import { NextRequest, NextResponse } from "next/server";
import { revalidateTag } from "next/cache";

export async function POST(request: NextRequest) {
  const url = new URL(request.url);
  const secret =
    url.searchParams.get("secret") || request.headers.get("x-revalidate-secret");
  const expectedSecret = process.env.SANITY_REVALIDATE_SECRET;

  if (!expectedSecret || secret !== expectedSecret) {
    return NextResponse.json(
      { error: "Invalid or missing revalidation secret" },
      { status: 401 }
    );
  }

  revalidateTag("campaign-data", "max");

  return NextResponse.json({
    revalidated: true,
    tag: "campaign-data",
    now: Date.now(),
  });
}

export async function GET(request: NextRequest) {
  return POST(request);
}
