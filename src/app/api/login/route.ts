
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

export async function POST(req) {
  try {
    const { email, password } = await req.json();

    if (!email || !password)
      return Response.json({ error: "Email and password required" }, { status: 400 });

    const user = await prisma.userlog.findUnique({ where: { email } });

    if (!user)
      return Response.json({ error: "Invalid email or password" }, { status: 401 });

    if (user.provider !== "manual")
      return Response.json({ error: "Use Google or GitHub login" }, { status: 400 });

    const valid = await bcrypt.compare(password, user.password || "");
    if (!valid)
      return Response.json({ error: "Invalid email or password" }, { status: 401 });

    return Response.json({ message: "Login successful" }, { status: 200 });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}
