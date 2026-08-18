import { NextResponse } from "next/server";
import { getRandomPhrase } from "../../../lib/phrases";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(getRandomPhrase(), {
    headers: { "Cache-Control": "no-store" },
  });
}
