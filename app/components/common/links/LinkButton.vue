<script setup lang="ts">
const props = defineProps(["to", "variant"]);

const style =
  props.variant === "primary"
    ? "bg-peach-400 text-peach-gray-950"
    : " bg-transparent text-peach-400 border-2 border-peach-400";
</script>

<template>
  <NuxtLink
    :to="to"
    :class="`${style} font-semibold px-4 py-3 rounded-xl flex w-fit h-fit items-center gap-1 transition-transform duration-[400ms] ease-bounce hover:scale-110`"
  >
    <slot />
  </NuxtLink>
</template>
