
import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  try {
    const companies = await prisma.company.findMany({
      include: { jobs: true },
    });
    return NextResponse.json(companies);
  } catch (err) {
    return NextResponse.json({ error: "Failed to fetch companies" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const { name, logo, jobs } = data;

    const company = await prisma.company.create({
      data: {
        name,
        logo,
        jobs: { create: jobs }, 
      },
      include: { jobs: true },
    });

    return NextResponse.json(company);
  } catch (err) {
    return NextResponse.json({ error: "Failed to create company" }, { status: 500 });
  }
}
