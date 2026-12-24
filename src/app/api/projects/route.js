import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { handleApiError } from "@/lib/api";
import { visibleProjectWhere } from "@/lib/projectVisibility";

export async function GET() {
  try {
    const projects = await prisma.project.findMany({ where: visibleProjectWhere });
    return NextResponse.json(projects);
  } catch (error) {
    return handleApiError(error, "Projects API: failed to fetch projects:", "Failed to fetch projects");
  }
}
