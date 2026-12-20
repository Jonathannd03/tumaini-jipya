<template>
  <div :class="['container', { 'max-w-none': fluid }]">
    <slot />
  </div>
</template>

<script setup>
defineProps({
  fluid: {
    type: Boolean,
    default: false
  }
})
</script>
