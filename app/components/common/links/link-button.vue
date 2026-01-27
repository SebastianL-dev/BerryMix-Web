<script setup lang="ts">
const props = defineProps(["to", "variant", "target", "external"]);

const style =
  props.variant === "primary"
    ? "bg-peach-400 text-peach-gray-950"
    : "bg-transparent text-peach-400 shadow-[inset_0_0_0_2px_currentColor]";
</script>

<template>
  <NuxtLink
    :to="to"
    :class="`${style} font-semibold px-4 py-3 rounded-xl flex w-fit h-fit items-center gap-2 transition-transform duration-[400ms] ease-bounce hover:scale-110`"
    :target="target"
    :external="external"
  >
    <slot />
  </NuxtLink>
</template>
