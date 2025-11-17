import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req: Request, context: any) {
  const { params } = context;

  if (!params.id) {
    return new Response(JSON.stringify({ error: "ID missing" }), { status: 400 });
  }

  try {
    const profile = await prisma.profile.findUnique({
      where: { id: params.id }, 
    });

    if (!profile) {
      return new Response(JSON.stringify({ error: "Profile not found" }), { status: 404 });
    }

    return new Response(JSON.stringify(profile), { status: 200 });
  } catch (err: any) {
    console.error(err);
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}
