import type { APIRoute } from "astro";
import { Clients, db, eq, sql } from "astro:db";
import prisma from "src/lib/prisma";
export const prerender = false;

export const GET: APIRoute = async ({ params, request }) => {
  const clients = await prisma.client.findMany({
    where: {
      isActive: true,
    },
  });

  return new Response(JSON.stringify(clients), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const POST: APIRoute = async ({ params, request }) => {
  const body = await request.json();
  const client = await prisma.client.create({
    data: {
      age: body.age,
      name: body.name,
    },
  });

  if (!client) {
    return new Response(
      JSON.stringify({
        message: "No fue posible crear el cliente",
      }),
      { status: 500 }
    );
  }

  return new Response(
    JSON.stringify({
      message: "Post creado con exito!",
      post: {
        ...body,
        client,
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
