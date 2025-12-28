import { defineAction } from "astro:actions";
import { z } from "astro/zod";
import { getGreetAction } from "./posts/get-greet.action";
import { getPostLikesAction } from "./posts/getPostLikes.action";
import { updateLikesAction } from "./posts/update-likes.action";

export const server = {
  getGreeting: getGreetAction,
  getLikes: getPostLikesAction,
  updateLikes: updateLikesAction,
};
