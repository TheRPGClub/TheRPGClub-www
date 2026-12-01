import { fetchStatuses } from "@/lib/api/service-status";

// The About page's service status, for its once-a-minute refresh (spec
// api#535), so the browser never calls the API itself. Public, as the page
// is; it reads no session, and both API reads skip Neon.
export async function GET() {
  return Response.json(await fetchStatuses(), { headers: { "Cache-Control": "no-store" } });
}
