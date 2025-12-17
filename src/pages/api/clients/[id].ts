import type { APIRoute } from "astro";
import { Clients, db, eq, sql } from "astro:db";
export const prerender = false;

export const GET: APIRoute = async ({ params, request }) => {
  const id = +params.id!;

  const post = await db.select().from(Clients).where(eq(Clients.id, id));

  return new Response(JSON.stringify(post[0]), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
    },
  });
};
export const PATCH: APIRoute = async ({ params, request }) => {
  const id = +params.id!;
  const body = await request.json();

  const post = await db.select().from(Clients).where(eq(Clients.id, id));
  if (post.length == 0)
    return new Response(JSON.stringify({ message: "Post no encontrado" }), {
      headers: {
        "Content-Type": "application/json",
      },
    });
  await db
    .update(Clients)
    .set({ age: body.age ?? post[0].age, name: body.name ?? post[0].name })
    .where(eq(Clients.id, id));

  return new Response(JSON.stringify(post), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
    },
  });
};
export const DELETE: APIRoute = async ({ params, request }) => {
  const id = +params.id!;

  const post = await db.select().from(Clients).where(eq(Clients.id, id));
  if (post.length == 0)
    return new Response(
      JSON.stringify({
        message: "El post ya fue eliminado",
      }),
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  await db.delete(Clients).where(eq(Clients.id, id));

  return new Response(JSON.stringify(post), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
    },
  });
};
