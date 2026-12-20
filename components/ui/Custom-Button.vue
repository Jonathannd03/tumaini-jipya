<template>
  <button
    type="button"
    :class="buttonClasses"
    @click="$emit('click')"
  >
    <slot />
  </button>
</template>

<script setup>
import { computed } from 'vue';

defineEmits(['click']);

const props = defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'outline', 'secondary'].includes(value)
  },
  size: {
    type: String,
    default: 'medium',
    validator: (value) => ['small', 'medium', 'large'].includes(value)
  }
});

// The system's buttons: ink for the primary, the quiet one for the rest.
const buttonClasses = computed(() => {
  const variants = {
    primary: 'btn',
    outline: 'btn btn--quiet',
    secondary: 'btn btn--quiet'
  };

  const sizes = {
    small: 'btn--sm',
    medium: '',
    large: ''
  };

  return `${variants[props.variant]} ${sizes[props.size]}`.trim();
});
</script>
