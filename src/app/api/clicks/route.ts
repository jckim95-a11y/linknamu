import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

function db() {
  return clientPromise.then((c) => c.db("linknamu"));
}

export async function GET() {
  const col = (await db()).collection("clicks");
  const docs = await col.find({}).toArray();

  const counts: Record<string, number> = {};
  for (const doc of docs) {
    counts[doc.linkId] = doc.count;
  }
  return NextResponse.json(counts);
}

export async function POST(req: NextRequest) {
  const { linkId } = await req.json();
  if (typeof linkId !== "string") {
    return NextResponse.json({ error: "linkId required" }, { status: 400 });
  }

  const col = (await db()).collection("clicks");
  await col.updateOne(
    { linkId },
    { $inc: { count: 1 } },
    { upsert: true },
  );

  return NextResponse.json({ ok: true });
}
