
import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
export async function GET() {
  try {
    const companies = await prisma.company.findMany({
      include: { jobs: true },
    });

    return NextResponse.json(companies, { status: 200 });
  } catch (err) {
    console.error("GET ERROR:", err);
    return NextResponse.json(
      { error: "Failed to fetch companies" },
      { status: 500 }
    );
  }
}
export async function POST(req: Request) {
  try {
    const data = await req.json();

    const { name, logo, jobs } = data;
    if (!name || !logo) {
      return NextResponse.json(
        { error: "Name and Logo are required" },
        { status: 400 }
      );
    }

    if (!Array.isArray(jobs) || jobs.length === 0) {
      return NextResponse.json(
        { error: "Jobs array is required" },
        { status: 400 }
      );
    }

    for (const job of jobs) {
      if (!job.title || !job.location || !job.type || !job.description) {
        return NextResponse.json(
          {
            error:
              "Each job must include title, location, type, and description",
          },
          { status: 400 }
        );
      }
    }
    const company = await prisma.company.create({
      data: {
        name,
        logo,
        jobs: {
          create: jobs,
        },
      },
      include: { jobs: true },
    });

    return NextResponse.json(company, { status: 201 });
  } catch (err) {
    console.error("POST ERROR:", err);
    return NextResponse.json(
      { error: "Failed to create company" },
      { status: 500 }
    );
  }
}
