<script setup>
defineProps(["to", "target", "external"]);
</script>

<template>
  <NuxtLink
    :to="to"
    ,
    :target="target"
    :external="external"
    class="flex p-0.5 hover:scale-[1.15] icon-link"
  >
    <slot />
  </NuxtLink>
</template>
