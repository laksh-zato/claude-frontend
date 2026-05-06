export const runtime = "edge";

const BACKEND = process.env.RENDER_BACKEND_URL!;

export async function POST(req: Request) {
  const body = await req.text();
  const upstream = await fetch(`${BACKEND}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
  });
  return new Response(upstream.body, {
    status: upstream.status,
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      "X-Accel-Buffering": "no",
    },
  });
}
