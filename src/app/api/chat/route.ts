// app/api/chat/route.ts

export const runtime = "edge";

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const backendResponse = await fetch("http://127.0.0.1:8000/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ messages }),
    });

    if (!backendResponse.ok) {
      const errorText = await backendResponse.text();
      throw new Error(`Backend error: ${backendResponse.status} ${errorText}`);
    }

    // Proxy the stream directly to the frontend
    return new Response(backendResponse.body, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        // These headers ensure the browser doesn't buffer the stream
        "Cache-Control": "no-cache, no-transform",
        Connection: "keep-alive",
        "X-Accel-Buffering": "no",
      },
    });
  } catch (error: unknown) {
    console.error("Chat API error:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Failed to process chat request";
    return new Response(
      JSON.stringify({
        error: errorMessage,
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
