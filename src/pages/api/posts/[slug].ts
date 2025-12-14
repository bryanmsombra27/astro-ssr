import type { APIRoute, GetStaticPaths } from "astro";
import { getEntry } from "astro:content";

export const prerender = false;

export const GET: APIRoute = async ({ params, request }) => {
  const { slug } = params;

  const post = await getEntry("blog", slug!);

  if (!post)
    return new Response(
      JSON.stringify({
        message: `El post ${slug} no fue encontrado`,
      }),
      { status: 404 }
    );

  return new Response(JSON.stringify(post), { status: 200 });
};
export const POST: APIRoute = async ({ params, request }) => {
  const post = await request.json();

  return new Response(JSON.stringify(post), {
    status: 201,
    headers: {
      "Content-Type": "application/json",
    },
  });
};

// TAMBIEN SE PUEDE USAR EL STATICPATH EN REST ENDPOINTS
// export const getStaticPaths: GetStaticPaths = async () => {
//   return [
//     {
//       params: {
//         slug: "first-post",
//       },
//     },
//   ];
// };

export const PUT: APIRoute = async ({ params, request }) => {
  const post = await request.json();

  return new Response(JSON.stringify(post), {
    status: 201,
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const PATCH: APIRoute = async ({ params, request }) => {
  const post = await request.json();

  return new Response(JSON.stringify(post), {
    status: 201,
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const DELETE: APIRoute = async ({ params, request }) => {
  const post = await request.json();

  return new Response(JSON.stringify(post), {
    status: 201,
    headers: {
      "Content-Type": "application/json",
    },
  });
};
