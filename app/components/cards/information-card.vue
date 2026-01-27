<script setup lang="ts">
import BerrymixLogo from "../common/berrymix-logo.vue";
import MainChip from "../common/chips/main-chip.vue";
import LinkButton from "../common/links/link-button.vue";
import TextLink from "../common/links/text-link.vue";
</script>

<template>
  <article
    class="bg-peach-gray-900/50 h-full p-12 rounded-3xl flex flex-col justify-between"
  >
    <header>
      <div class="flex items-center gap-4">
        <BerrymixLogo width="32" class="-rotate-[9deg]" />

        <div class="flex flex-col">
          <span class="text-2xl font-black">
            Berry<span class="text-peach-400">Mix</span>
          </span>
          <span class="text-sm text-peach-gray-700 font-semibold">v1.0.0</span>
        </div>
      </div>
    </header>

    <div class="flex flex-col text-center gap-8">
      <div class="flex flex-col gap-4 items-center justify-center">
        <h1 class="text-5xl font-black mx-12">
          Best AI mix for your
          <strong class="text-peach-400">Productivity</strong>
        </h1>

        <p class="text-peach-gray-400 font-semibold text-base">
          An AI chat built to help JavaScript and TypeScript developers write
          better code, solve problems faster, and stay focused.
        </p>
      </div>

      <div class="flex flex-col gap-20 items-center">
        <ul class="flex gap-4 w-full justify-center h-fit">
          <li class="flex">
            <MainChip variant="primary">
              <Icon name="tabler:input-ai" size="16" />
              AI Chat
            </MainChip>
          </li>
          <li class="flex">
            <MainChip variant="primary">
              <Icon name="tabler:terminal-2" size="16" />
              Debug Trace
            </MainChip>
          </li>
          <li class="flex">
            <MainChip variant="primary">
              <Icon name="tabler:sparkles" size="16" />
              Context Aware
            </MainChip>
          </li>
        </ul>

        <LinkButton to="/" variant="secondary" class="text-base">
          Chat without account
          <Icon name="tabler:arrow-right" size="24" />
        </LinkButton>
      </div>
    </div>

    <footer
      class="flex w-full justify-center gap-6 font-semibold text-peach-gray-800 text-xs"
    >
      <TextLink to="/terms" variant="darkGray">Terms of Service</TextLink>
      <TextLink to="/policy" variant="darkGray">Privacy Policy</TextLink>
    </footer>
  </article>
</template>
