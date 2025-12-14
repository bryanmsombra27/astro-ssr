import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

export const prerender = false;

export const GET: APIRoute = async ({ params, request }) => {
  const posts = await getCollection("blog");

  const url = new URL(request.url);
  const slug = url.searchParams.get("slug");

  if (slug) {
    const post = posts.find((post) => post.id == slug);
    if (!post) {
      return new Response(
        JSON.stringify({
          message: `No fue posible encontrar ese post: ${slug}`,
        }),
        {
          status: 404,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
    }
    const jsonResponse = JSON.stringify(post);
    return new Response(jsonResponse, {
      status: 200,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }

  const jsonResponse = JSON.stringify(posts);

  return new Response(jsonResponse, {
    status: 200,
    headers: {
      "Content-Type": "application/json",
    },
  });
};
