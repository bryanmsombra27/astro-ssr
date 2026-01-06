import type { APIRoute } from "astro";
import { Clients, db, eq, sql } from "astro:db";
import prisma from "src/lib/prisma";
export const prerender = false;

export const GET: APIRoute = async ({ params, request }) => {
  const id = params.id!;

  const client = await prisma.client.findFirst({
    where: {
      id,
      isActive: true,
    },
  });

  if (!client) {
    return new Response(
      JSON.stringify({
        message: "Usuario no encontrado",
      }),
      {
        status: 404,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }

  return new Response(JSON.stringify(client), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
    },
  });
};
export const PATCH: APIRoute = async ({ params, request }) => {
  const id = params.id!;
  const body = await request.json();

  const post = await prisma.client.update({
    data: body,
    where: {
      id,
      isActive: true,
    },
  });

  if (!post)
    return new Response(JSON.stringify({ message: "Post no encontrado" }), {
      headers: {
        "Content-Type": "application/json",
      },
    });

  return new Response(JSON.stringify(post), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
    },
  });
};
export const DELETE: APIRoute = async ({ params, request }) => {
  const id = params.id!;

  const client = await prisma.client.delete({
    where: {
      id,
    },
  });

  return new Response(JSON.stringify(client), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
    },
  });
};
