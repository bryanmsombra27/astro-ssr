import { getCollection } from "astro:content";
import { db, Clients, Posts } from "astro:db";

// https://astro.build/db/seed
export default async function seed() {
  // TODO
  await db.insert(Clients).values([
    { id: 6, name: "Kasim", age: 18 },
    { id: 7, name: "Mina", age: 20 },
    { id: 8, name: "Mina 2", age: 22 },
    { id: 9, name: "Mina 3", age: 23 },
    { id: 10, name: "Mina 4", age: 24 },
  ]);

  const posts = await getCollection("blog");
  await db.insert(Posts).values(
    posts.map((post) => ({
      id: post.id,
      title: post.data.title,
      likes: Math.round(Math.random() * 100),
    }))
  );
}
