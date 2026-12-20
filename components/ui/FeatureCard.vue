<template>
  <!-- A flat feature block under a hairline: an optional line icon, the title,
       the text. The colour props are kept for callers and no longer drawn. -->
  <div class="feature">
    <div v-if="iconPath || $slots.icon" class="feature__icon">
      <slot name="icon">
        <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path :d="iconPath" />
        </svg>
      </slot>
    </div>

    <h3 class="feature__title">
      <slot name="title">{{ title }}</slot>
    </h3>

    <p class="mt-3 text-ink-2">
      <slot>{{ description }}</slot>
    </p>

    <p v-if="hasLink" class="feature__more mt-5">{{ linkText || 'Mehr erfahren' }}</p>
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
  // Kept for callers; no longer drawn
  gradient: {
    type: String,
    default: ''
  },
  iconPath: {
    type: String,
    default: ''
  },
  // Kept for callers; no longer drawn
  borderColor: {
    type: String,
    default: ''
  },
  linkText: {
    type: String,
    default: 'Mehr erfahren'
  },
  // Kept for callers; no longer drawn
  linkColor: {
    type: String,
    default: ''
  },
  hasLink: {
    type: Boolean,
    default: false
  }
});
</script>

<style scoped>
.feature {
  padding-top: var(--space-lg);
  border-top: var(--rule-hair) solid var(--color-rule-strong);
}

.feature__icon {
  margin-bottom: var(--space-md);
  color: var(--color-ink-2);
}

.feature__title {
  font-size: var(--text-title);
  overflow-wrap: break-word;
  min-width: 0;
}

/* Links passed into the slots keep the system's ring and press */
.feature :slotted(a:focus-visible) {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}

.feature :slotted(a:active) {
  color: var(--color-teal-deep);
}

.feature__more {
  color: var(--color-ink);
  font-weight: 600;
  text-decoration: underline;
  text-decoration-color: var(--color-rule);
  text-decoration-thickness: 2px;
  text-underline-offset: 0.22em;
}
</style>
