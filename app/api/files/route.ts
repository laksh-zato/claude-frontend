export const runtime = "edge";

const BACKEND = process.env.RENDER_BACKEND_URL!;

export async function POST(req: Request) {
  const form = await req.formData();
  const upstream = await fetch(`${BACKEND}/files`, {
    method: "POST",
    body: form,
  });
  const text = await upstream.text();
  return new Response(text, {
    status: upstream.status,
    headers: { "Content-Type": "application/json" },
  });
}
