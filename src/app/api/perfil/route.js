export const dynamic = "force-dynamic";

import { headers } from "next/headers";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { auth, ensureAuthSetup } from "@/lib/auth";
import { db } from "@/db/index";
import { user } from "@/db/schema";

const profileSchema = z.object({
  name: z.string().trim().min(1).max(80),
});

async function getSessionOrNull() {
  await ensureAuthSetup();
  return auth.api.getSession({
    headers: await headers(),
  });
}

export async function GET() {
  try {
    const session = await getSessionOrNull();

    if (!session) {
      return new Response(JSON.stringify({ error: "No autorizado" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response(
      JSON.stringify({
        id: session.user.id,
        email: session.user.email,
        name: session.user.name,
      }),
      { headers: { "Content-Type": "application/json" } }
    );
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}

export async function PUT(request) {
  try {
    const session = await getSessionOrNull();

    if (!session) {
      return new Response(JSON.stringify({ error: "No autorizado" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }

    const body = await request.json();
    const parsed = profileSchema.safeParse(body);

    if (!parsed.success) {
      return new Response(JSON.stringify({ error: "Datos invalidos" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const [updatedUser] = await db
      .update(user)
      .set({ name: parsed.data.name, updatedAt: new Date() })
      .where(eq(user.id, session.user.id))
      .returning({
        id: user.id,
        email: user.email,
        name: user.name,
      });

    return new Response(JSON.stringify(updatedUser), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
