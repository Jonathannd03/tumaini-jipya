<template>
  <!-- Inner-page hero, the Banner posture: the page's name large on the left,
       its one line beside it, the first section starting above the fold.
       The badge prop is accepted but no longer drawn (an eyebrow). -->
  <section class="page-hero border-b border-rule">
    <div class="container">
      <div class="grid-12 items-end gap-y-6">
        <h1 class="col-span-12 lg:col-span-7">
          {{ fullTitle }}
        </h1>
        <div v-if="description || $slots.default" class="col-span-12 flex flex-col gap-6 lg:col-span-5">
          <p v-if="description" class="lead text-ink-2">
            {{ description }}
          </p>
          <div v-if="$slots.default">
            <slot />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  badge: {
    type: String,
    default: ''
  },
  title: {
    type: String,
    required: true
  },
  // Joined to the title and set the same way
  highlightedText: {
    type: String,
    default: ''
  },
  description: {
    type: String,
    default: ''
  }
});

const fullTitle = computed(() => (props.highlightedText ? `${props.title} ${props.highlightedText}` : props.title));
</script>

<style scoped>
.page-hero {
  padding-block: var(--space-3xl) var(--space-2xl);
}

.page-hero h1 {
  max-width: 16ch;
  font-size: var(--text-display-s);
  text-wrap: balance;
  hyphens: auto;
}

@media (max-width: 60rem) {
  .page-hero {
    padding-block: var(--space-2xl) var(--space-xl);
  }
}
</style>
