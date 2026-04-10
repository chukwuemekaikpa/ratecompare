import { newsArticles } from "@/lib/data";

export async function GET() {
  return Response.json({
    data: newsArticles,
    meta: { total: newsArticles.length },
  });
}
