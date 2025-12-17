import type { APIRoute } from "astro";
import { Clients, db, eq, sql } from "astro:db";
export const prerender = false;

export const GET: APIRoute = async ({ params, request }) => {
  const clients = await db.select().from(Clients);

  return new Response(JSON.stringify(clients), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const POST: APIRoute = async ({ params, request }) => {
  const body = await request.json();

  const post = await db.insert(Clients).values({
    age: body.age,
    name: body.name,
  });

  return new Response(
    JSON.stringify({
      message: "Post creado con exito!",
      post: {
        ...body,
        id: post.lastInsertRowid?.toString(),
      },
    }),
    {
      status: 201,

      headers: {
        "Content-Type": "application/json",
      },
    }
  );
};
