import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const data = await req.json();

    if (!data.name || !data.email || !data.skill) {
      return new Response(JSON.stringify({ error: "Missing fields" }), { status: 400 });
    }

    const profile = await prisma.profile.upsert({
      where: { email: data.email },
      update: {
        name: data.name,
        skill: data.skill,
        location: data.location,
        experience: data.experience,
        jobPreference: data.jobPreference,
        image: data.image,
      },
      create: {
        name: data.name,
        email: data.email,
        skill: data.skill,
        location: data.location,
        experience: data.experience,
        jobPreference: data.jobPreference,
        image: data.image,
      },
    });
    await prisma.userlog.update({
      where: { email: data.email },
      data: { isNewUser: false },
    });

    return new Response(JSON.stringify(profile), { status: 201 });

  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}

export async function GET() {
  try {
    const profiles = await prisma.profile.findMany();
    return new Response(JSON.stringify(profiles), { status: 200 });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}
