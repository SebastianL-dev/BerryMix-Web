<script setup>
defineProps({
  width: { type: String, default: "100%" },
  height: { type: String, default: "100%" },
  color1: { type: String, default: "#f49a55" },
  color2: { type: String, default: "#ffb171" },
});
</script>

<template>
  <svg
    :width="width"
    :height="height"
    viewBox="0 0 174 167"
    version="1.1"
    xmlns="http://www.w3.org/2000/svg"
    xmlns:xlink="http://www.w3.org/1999/xlink"
    xml:space="preserve"
    xmlns:serif="http://www.serif.com/"
    style="
      fill-rule: evenodd;
      clip-rule: evenodd;
      stroke-linecap: round;
      stroke-linejoin: round;
      stroke-miterlimit: 1.5;
    "
  >
    <g id="BerryMix-Alternate-Isotype" serif:id="BerryMix Alternate Isotype">
      <path
        d="M165.359,105.74l-33.368,52.704l-92.701,0l-30.956,-52.704l157.025,-0Z"
        :style="`fill: ${color1}; stroke: ${color1}; stroke-width: 16.67px`"
      />
      <path
        d="M8.333,68.163l35.368,-59.829l92.701,0l28.956,59.829l-157.025,0Z"
        :style="`fill: ${color2}; stroke: ${color2}; stroke-width: 16.67px`"
      />
    </g>
  </svg>
</template>
