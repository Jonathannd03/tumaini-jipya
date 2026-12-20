<template>
  <section :class="['section', background]">
    <slot />
  </section>
</template>

<script setup>
defineProps({
  // A token class: bg-paper, bg-paper-2 or bg-ink text-on-ink
  background: {
    type: String,
    default: 'bg-paper'
  }
})
</script>
