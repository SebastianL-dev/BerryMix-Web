<script setup lang="ts">
import BerrymixLogo from "./components/common/berrymix-logo.vue";
import Header from "./components/common/header.vue";
import LinkButton from "./components/common/links/link-button.vue";
import MiniFooter from "./components/common/mini-footer.vue";
</script>

<!-- TODO: Add anchor/link to berrymix logo images -->
<template>
  <div class="grid min-h-screen grid-rows-[auto_1fr_auto]">
    <Header />

    <main class="flex flex-col justify-center items-center mx-[5%] gap-12">
      <div class="flex flex-col items-center justify-center gap-4">
        <div class="flex items-center text-[16rem] font-black gap-4 mb-8">
          <span class="flex h-full items-center">4</span>
          <BerrymixLogo width="154" class="-rotate-6" />
          <span class="flex h-full items-center">4</span>
        </div>

        <h1 class="text-5xl font-black text-center">
          <span class="text-peach-400">¡Oops...</span> Wrong mix!
        </h1>
        <p
          class="text-center text-lg text-peach-gray-200 font-semibold max-w-xl"
        >
          This berry mix went wrong. The ingredients you&apos;re looking for
          aren&apos;t here… yet. :&#x0028;
        </p>
      </div>

      <div class="flex gap-6 items-center text-base">
        <LinkButton to="/about" variant="primary">Back home</LinkButton>
        <LinkButton to="/">
          Go to chat
          <Icon name="tabler:arrow-right" size="18" />
        </LinkButton>
      </div>
    </main>

    <MiniFooter />
  </div>
</template>
