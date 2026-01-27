<script setup>
const props = defineProps(["to", "variant", "target", "external"]);

let style;

switch (props.variant) {
  case "primary":
    style = "text-peach-400";
    break;

  case "darkGray":
    style = "text-peach-gray-800 hover:text-peach-gray-700";
    break;

  default:
    style = "text-peach-gray-600 hover:text-peach-gray-300";
}
</script>

<template>
  <NuxtLink
    :to="to"
    :target="target"
    :external="external"
    :class="`${style} transition-colors ease-in-out duration-200 p-1`"
  >
    <slot />
  </NuxtLink>
</template>
