import { prisma } from "@/lib/db";
import { allInstitutions as fallbackInstitutions } from "@/lib/data";

export async function GET() {
  try {
    const dbCount = await Promise.race([
      prisma.institution.count(),
      new Promise<number>((_, reject) =>
        setTimeout(() => reject(new Error("DB timeout")), 5000)
      ),
    ]);

    if (dbCount > 0) {
      const institutions = await prisma.institution.findMany({
        where: { isActive: true },
        orderBy: { name: "asc" },
      });

      const data = institutions.map((inst) => ({
        id: inst.id,
        name: inst.name,
        type: inst.type,
        regulator: inst.regulator,
        licenseNumber: inst.licenseNumber,
        licenseStatus: inst.licenseStatus,
        logoUrl: inst.logoUrl,
        websiteUrl: inst.websiteUrl,
        slug: inst.slug,
      }));

      return Response.json({
        data,
        meta: { total: data.length },
        source: "database",
      });
    }
  } catch {
    // Fall through to hardcoded data
  }

  return Response.json({
    data: fallbackInstitutions,
    meta: { total: fallbackInstitutions.length },
    source: "static",
  });
}
