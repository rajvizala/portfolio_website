import { fetchPullRequests } from "@/lib/github";
import { personal } from "@/lib/data";

export async function GET() {
  const username = new URL(personal.github).pathname.slice(1);
  try {
    const data = await fetchPullRequests(username, process.env.GITHUB_TOKEN);
    return Response.json(data, { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } });
  } catch {
    return Response.json({ error: "GitHub activity unavailable" }, { status: 503 });
  }
}
