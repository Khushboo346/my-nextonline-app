
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const data = await req.json();

    if (!data.name || !data.email || !data.phone) {
      return new Response(JSON.stringify({ error: "Required fields missing" }), { status: 400 });
    }

    const newApp = await prisma.application.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        experience: data.experience || null,
        qualification: data.qualification || null,
        location: data.location || null,
        coverLetter: data.coverLetter || null,
      },
    });

    return new Response(JSON.stringify({ message: "Application submitted", application: newApp }), { status: 200 });
  } catch (err) {
    console.error("Error saving application:", err);
    return new Response(JSON.stringify({ error: "Error saving application" }), { status: 500 });
  }
}


