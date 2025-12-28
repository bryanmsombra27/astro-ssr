import { defineAction } from "astro:actions";
import { z } from "astro/zod";
import { db, eq, Posts } from "astro:db";

export const updateLikesAction = defineAction({
  input: z.object({
    postId: z.string(),
    likes: z.number(),
  }),
  handler: async ({ likes, postId }) => {
    const posts = await db.select().from(Posts).where(eq(Posts.id, postId));

    if (posts.length == 0) {
      const newPost = {
        id: postId,
        title: "Post Not Found",
        likes: 0,
      };

      await db.insert(Posts).values(newPost);
      posts.push(newPost);
    }

    const post = posts[0];
    post.likes = post.likes + likes;

    await db
      .update(Posts)
      .set({ likes: post.likes })
      .where(eq(Posts.id, postId));

    return "likes actualizados con exito!";
  },
});
