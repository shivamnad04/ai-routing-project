import { askLLMForRouting } from "@/lib/mockLLM";
import { route } from "@/lib/mcpRouter";

export async function POST(req) {
  try {
    const body = await req.json();
    const query = body?.query;

    if (!query || typeof query !== "string") {
      return Response.json(
        { error: "Missing `query` in JSON body" },
        { status: 400 }
      );
    }

    // Step 1: Ask LLM -> get routing instructions
    const instruction = await askLLMForRouting(query);

    // Step 2: MCP Router -> execute tool & get English answer
    const english = await route(instruction);

    // Step 3: Return ONLY clean English result
    return Response.json({ answer: english }, { status: 200 });
  } catch (err) {
    return Response.json(
      {
        answer:
          "Sorry — an internal error occurred while processing your request.",
      },
      { status: 500 }
    );
  }
}
