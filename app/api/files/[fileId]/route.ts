export const runtime = "edge";

const BACKEND = process.env.RENDER_BACKEND_URL!;

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ fileId: string }> },
) {
  const { fileId } = await params;
  await fetch(`${BACKEND}/files/${fileId}`, { method: "DELETE" });
  return new Response(null, { status: 204 });
}
