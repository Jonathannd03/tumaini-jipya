<template>
  <!-- A closing block under an ink rule: the heading on the left, the line,
       the actions and any footnote on the right. No box, no gradient. -->
  <div class="cta grid-12 gap-y-8">
    <h2 class="col-span-12 lg:col-span-6">
      <slot name="title">{{ title }}</slot>
    </h2>

    <div class="col-span-12 flex flex-col gap-8 lg:col-span-5 lg:col-start-8">
      <p v-if="description || $slots.description" class="lead text-ink-2">
        <slot name="description">{{ description }}</slot>
      </p>

      <div class="flex flex-wrap gap-3">
        <slot name="actions">
          <NuxtLink
            v-if="primaryText"
            :to="primaryLink"
            class="btn"
            :class="primaryLink.startsWith('/donate') ? 'btn--give' : ''"
          >
            {{ primaryText }}
          </NuxtLink>
          <NuxtLink
            v-if="secondaryText"
            :to="secondaryLink"
            class="btn btn--quiet"
          >
            {{ secondaryText }}
          </NuxtLink>
        </slot>
      </div>

      <p v-if="$slots.footnote" class="text-sm text-muted">
        <slot name="footnote" />
      </p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: ''
  },
  description: {
    type: String,
    default: ''
  },
  primaryText: {
    type: String,
    default: ''
  },
  primaryLink: {
    type: String,
    default: '/donate'
  },
  secondaryText: {
    type: String,
    default: ''
  },
  secondaryLink: {
    type: String,
    default: '/membership'
  }
});
</script>

<style scoped>
.cta {
  padding-top: var(--space-2xl);
  border-top: 2px solid var(--color-rule-strong);
}
</style>
