import { fetchStatusCheck } from "@/lib/api/service-status";

// The About page's service status and when it was checked, for its
// once-a-minute refresh (spec api#535), so the browser never calls the API
// itself. Public, as the page is; it reads no session, both API reads skip
// Neon, and the check is cached for 15s on the server, shared with the page.
export async function GET() {
  return Response.json(await fetchStatusCheck(), { headers: { "Cache-Control": "no-store" } });
}
