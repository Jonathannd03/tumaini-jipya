<template>
  <!-- A head block: the heading on the left, its one line beside it on wide
       screens. The badge prop is still accepted but no longer drawn: a label
       over a heading is an eyebrow. -->
  <div class="grid-12 mb-12 gap-y-4 lg:mb-16" :class="{ 'items-end': split }">
    <h2 class="col-span-12" :class="split ? 'lg:col-span-6' : 'lg:col-span-8'">
      <slot name="title">{{ fullTitle }}</slot>
    </h2>

    <p
      v-if="description || $slots.description"
      class="lead col-span-12 text-ink-2"
      :class="split ? 'lg:col-span-5 lg:col-start-8' : 'lg:col-span-7'"
    >
      <slot name="description">{{ description }}</slot>
    </p>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  title: {
    type: String,
    default: ''
  },
  highlightedText: {
    type: String,
    default: ''
  },
  description: {
    type: String,
    default: ''
  },
  badge: {
    type: String,
    default: ''
  },
  badgeIcon: {
    type: Object,
    default: null
  },
  badgeTone: {
    type: String,
    default: 'teal',
    validator: (value) => ['teal', 'sand'].includes(value)
  },
  align: {
    type: String,
    default: 'center',
    validator: (value) => ['center', 'left'].includes(value)
  },
  size: {
    type: String,
    default: 'normal',
    validator: (value) => ['normal', 'lg'].includes(value)
  },
  // Head on columns 1 to 6, its line on 8 to 12
  split: {
    type: Boolean,
    default: true
  }
});

// The highlighted words are set like the rest of the heading.
const fullTitle = computed(() => {
  if (props.highlightedText && !props.title.includes(props.highlightedText)) {
    return `${props.title} ${props.highlightedText}`;
  }
  return props.title;
});
</script>
