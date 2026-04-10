import { allInstitutions as institutions } from "@/lib/data";

export async function GET() {
  return Response.json({
    data: institutions,
    meta: { total: institutions.length },
  });
}
