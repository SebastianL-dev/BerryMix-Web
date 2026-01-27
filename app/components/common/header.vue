<script setup lang="ts">
import BerrymixLogo from "./berrymix-logo.vue";
import IconLink from "./links/icon-link.vue";
import LinkButton from "./links/link-button.vue";
import TextLink from "./links/text-link.vue";
</script>

<template>
  <header
    class="grid grid-cols-3 mx-[5%] justify-between text-sm font-semibold items-center rounded-2xl py-8"
  >
    <div class="flex gap-8 items-center">
      <BerrymixLogo width="24" class="-rotate-6" />
    </div>

    <nav class="flex justify-center h-full items-center">
      <ul class="flex gap-4">
        <li>
          <TextLink to="/features">Features</TextLink>
        </li>
        <li>
          <TextLink to="/changes">Changelog</TextLink>
        </li>
        <li><TextLink to="/s2l">About me</TextLink></li>
        <li>
          <TextLink to="/feedback">Feedback</TextLink>
        </li>
      </ul>
    </nav>

    <div class="flex gap-6 items-center justify-end">
      <TextLink to="/">Chat</TextLink>

      <div
        class="flex w-0.5 self-stretch rounded-full bg-peach-gray-900 my-3"
      />

      <div class="flex gap-4 items-center">
        <IconLink
          to="https://github.com/SebastianL-dev/berrymix"
          target="_blank"
          external
          class="text-peach-gray-600 hover:text-peach-gray-300"
        >
          <Icon name="tabler:brand-github" size="24" />
        </IconLink>

        <LinkButton
          to="https://buymeacoffee.com/sebastianldev"
          variant="primary"
          external
          target="_blank"
        >
          Support me
          <Icon name="tabler:coffee" size="20" />
        </LinkButton>
      </div>
    </div>
  </header>
</template>
