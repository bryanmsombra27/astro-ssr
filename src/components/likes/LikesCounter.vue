<template>
  <div v-if="isLoading">loading...</div>

  <button
    v-else-if="likeCount === 0"
    @click="likePost"
  >
    Like this Posts
  </button>
  <button
    v-else
    @click="likePost"
  >
    Likes <span> {{ likeCount }}</span>
  </button>
</template>

<script lang="ts" setup>
import { ref, watch } from "vue";
import confetti from "canvas-confetti";
import debounce from "lodash.debounce";
import { actions } from "astro:actions";

interface Props {
  postId: string;
}

const props = defineProps<Props>();
const likeCount = ref(0);
const likeClicks = ref(0);
const isLoading = ref(true);

watch(
  likeCount,

  debounce(() => {
    fetch(`/api/posts/likes${props.postId}`, {
      method: "PUT",
      body: JSON.stringify({
        likes: likeClicks.value,
      }),
      headers: {
        "Content-Type": "application/json",
      },
    });

    likeClicks.value = 0;
  }, 500)
);

const likePost = async () => {
  likeCount.value = likeCount.value + 1;

  likeClicks.value++;

  const { data, error } = await actions.getGreeting({
    age: 25,
    isActive: true,
    name: "koso",
  });

  if (error) {
    return alert("Algo malio sal!");
  }

  console.log(data);

  confetti({
    particleCount: 100,
    spread: 70,
    origin: {
      x: Math.random(),
      y: Math.random() - 0.2,
    },
  });
};

const getCurrentLikes = async () => {
  const response = await fetch(`/api/posts/likes/${props.postId}`);
  if (!response.ok) return;

  const data = await response.json();

  likeCount.value = data.likes;
  isLoading.value = false;

  console.log(data, "data");
};
getCurrentLikes();
</script>

<style scoped>
button {
  background-color: #5e51bc;
  color: white;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s;
}

button:hover {
  background-color: #4a3f9a;
}
</style>
