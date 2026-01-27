<script setup lang="ts">
import BerrymixLogoVariant from "./berrymix-logo-variant.vue";
import TextLink from "./links/text-link.vue";
</script>

<template>
  <footer
    class="grid grid-cols-3 mx-[5%] bg-peach-gray-925 px-8 py-4 text-xs text-peach-gray-700 rounded-2xl my-4"
  >
    <div class="flex items-center gap-2">
      <BerrymixLogoVariant width="14" color1="#6f605c" color2="#6f605c" />
      <span class="font-semibold">v1.0.0</span>
    </div>

    <div class="flex font-medium items-center justify-center">
      <span>&#x003C;/&#x003E; Made with</span>

      <Icon
        name="tabler:heart-filled"
        class="text-peach-gray-600 px-3"
        size="14"
      />

      <span>by</span>

      <TextLink
        to="https://github.com/SebastianL-dev"
        external
        target="_blank"
        class="font-semibold ml-0.5"
      >
        Sebastián Lozano
      </TextLink>
    </div>

    <div class="flex items-center gap-4 justify-end">
      <TextLink to="/terms" variant="darkGray">Terms of Service</TextLink>
      <TextLink to="/policy" variant="darkGray">Privacy Policy</TextLink>
    </div>
  </footer>
</template>
