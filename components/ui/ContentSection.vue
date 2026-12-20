<template>
  <section :id="id || undefined" :class="[paddingClass, backgroundClass]">
    <div class="container">
      <slot />
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  id: {
    type: String,
    default: ''
  },
  background: {
    type: String,
    default: 'white',
    validator: (value) => ['white', 'tinted', 'sand', 'dark'].includes(value)
  },
  padding: {
    type: String,
    default: 'normal',
    validator: (value) => ['normal', 'tight', 'loose', 'none'].includes(value)
  }
});

// The prop names are kept; the surfaces are the paper ladder now.
const backgroundClass = computed(() => {
  const backgrounds = {
    white: 'bg-paper',
    tinted: 'bg-paper-2',
    sand: 'bg-paper-2',
    dark: 'bg-ink text-on-ink'
  };
  return backgrounds[props.background];
});

const paddingClass = computed(() => {
  const paddings = {
    normal: 'section',
    tight: 'section--s',
    loose: 'section--l',
    none: ''
  };
  return paddings[props.padding];
});
</script>
