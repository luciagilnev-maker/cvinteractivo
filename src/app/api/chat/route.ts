import { NextRequest, NextResponse } from "next/server";
import { answerWithCVRag, NOT_FOUND_RESPONSE } from "@/lib/rag/engine";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { question?: unknown };
    const question =
      typeof body?.question === "string" ? body.question.trim() : "";

    if (!question || question.length > 500) {
      return NextResponse.json(
        {
          answer: NOT_FOUND_RESPONSE,
          citations: [],
          grounded: false,
          retrievedChunkIds: [],
        },
        { status: 400 }
      );
    }

    const result = answerWithCVRag(question);
    return NextResponse.json(result, { status: 200 });
  } catch {
    return NextResponse.json(
      {
        answer: NOT_FOUND_RESPONSE,
        citations: [],
        grounded: false,
        retrievedChunkIds: [],
      },
      { status: 500 }
    );
  }
}
