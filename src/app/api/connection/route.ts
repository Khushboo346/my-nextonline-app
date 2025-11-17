import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export async function GET() {
  try {
    const connections = await prisma.connection.findMany();
    return new Response(JSON.stringify(connections), { status: 200 });
  } catch (error) {
    return new Response(
      JSON.stringify({ error: "Failed to fetch" }),
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const data = await req.json();

    if (!data.name || !data.email) {
      return new Response(
        JSON.stringify({ error: "Required fields missing" }),
        { status: 400 }
      );
    }

    const newConnection = await prisma.connection.create({
      data: {
        name: data.name,
        email: data.email,
        image: data.image ?? null,
        skill: data.skill ?? null,
        jobPreference: data.jobPreference ?? null,
      },
    });

    return new Response(JSON.stringify(newConnection), { status: 200 });
  } catch (err: any) {
    return new Response(
      JSON.stringify({ error: err.message || "Error saving connection" }),
      { status: 500 }
    );
  }
}
