<script setup>
defineProps({
  width: { type: String, default: "100%" },
  height: { type: String, default: "100%" },
  color1: { type: String, default: "#f49a55" },
  color2: { type: String, default: "#ffb171" },
  color3: { type: String, default: "#5cba4c" },
  color4: { type: String, default: "#4f904c" },
});
</script>

<template>
  <svg
    :width="width"
    :height="height"
    viewBox="0 0 174 247"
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
    <g id="BerryMix-Main-Isotype" serif:id="BerryMix Main Isotype">
      <path
        d="M165.359,185.239l-33.39,52.69l-92.701,-0.039l-30.934,-52.717l157.025,0.066Z"
        :style="`fill: ${color1}; stroke: ${color1}; stroke-width: 16.67px`"
      />
      <path
        d="M8.333,155.18l35.326,-59.854l92.701,-0.064l28.998,59.809l-157.025,0.108Z"
        :style="`fill: ${color2}; stroke: ${color2}; stroke-width: 16.67px`"
      />
      <path
        d="M81.621,60.737l-39.847,-14.336l-8.304,-41.067l43.116,13.727l5.036,41.677Z"
        :style="`fill: ${color3}; stroke: ${color3}; stroke-width: 16.67px`"
      />
      <path
        d="M108.217,65.487l26.149,-9.27l5.857,-27.251l-28.275,8.843l-3.731,27.678Z"
        :style="`fill: ${color4}; stroke: ${color4}; stroke-width: 16.67px`"
      />
    </g>
  </svg>
</template>
