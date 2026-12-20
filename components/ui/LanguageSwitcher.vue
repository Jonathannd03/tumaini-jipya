<template>
  <div ref="dropdownRef" class="relative">
    <!-- Mobile: one button that cycles through the languages -->
    <button
      type="button"
      class="lang-button inline-flex md:hidden"
      :aria-label="`Language: ${currentLanguage.name}`"
      @click="cycleMobile"
    >
      <span class="whitespace-nowrap">{{ currentLanguage.code.toUpperCase() }}</span>
    </button>

    <!-- Desktop: dropdown -->
    <button
      type="button"
      class="lang-button hidden gap-1.5 md:inline-flex"
      :aria-expanded="isOpen"
      aria-haspopup="true"
      :aria-label="`Language: ${currentLanguage.name}`"
      @click="toggleDropdown"
    >
      <span>{{ currentLanguage.code.toUpperCase() }}</span>
      <svg
        class="chevron h-4 w-4"
        :class="{ 'is-open': isOpen }"
        fill="none"
        stroke="currentColor"
        stroke-width="1.75"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
      </svg>
    </button>

    <Transition name="menu">
      <div
        v-if="isOpen"
        class="lang-menu absolute right-0 z-dropdown mt-2 w-44"
      >
        <div role="menu" aria-orientation="vertical">
          <button
            v-for="lang in languages"
            :key="lang.code"
            type="button"
            class="lang-item"
            :aria-current="locale === lang.code ? 'true' : undefined"
            role="menuitem"
            @click="switchLanguage(lang.code)"
          >
            <span class="whitespace-nowrap">{{ lang.name }}</span>
            <span class="text-xs text-muted">{{ lang.code.toUpperCase() }}</span>
          </button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';

const { locale, setLocale } = useI18n();
const isOpen = ref(false);
const dropdownRef = ref(null);

const languages = [
  { code: 'de', name: 'Deutsch' },
  { code: 'en', name: 'English' },
  { code: 'fr', name: 'Français' }
];

const currentLanguage = computed(() => {
  return languages.find(lang => lang.code === locale.value) || languages[0];
});

const toggleDropdown = () => {
  isOpen.value = !isOpen.value;
};

const switchLanguage = async (code) => {
  await setLocale(code);
  isOpen.value = false;
};

// Mobile: cycle through languages on tap
const cycleMobile = async () => {
  const currentIndex = languages.findIndex(lang => lang.code === locale.value);
  const nextIndex = (currentIndex + 1) % languages.length;
  await setLocale(languages[nextIndex].code);
};

const handleClickOutside = (event) => {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target)) {
    isOpen.value = false;
  }
};

onMounted(() => {
  document.addEventListener('click', handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside);
});
</script>

<style scoped>
.lang-button {
  white-space: nowrap;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  min-height: 44px;
  padding: 0 var(--space-sm);
  border: var(--rule-hair) solid var(--color-rule);
  border-radius: var(--radius-input);
  background: var(--color-paper);
  color: var(--color-ink);
  font-size: var(--text-sm);
  font-weight: 600;
  transition: border-color var(--dur-micro) var(--ease-out), background-color var(--dur-micro) var(--ease-out);
}

.lang-button:hover {
  border-color: var(--color-muted);
}

.lang-button:active {
  background: var(--color-paper-2);
}

.lang-button:focus-visible,
.lang-item:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}

.chevron {
  transition: transform var(--dur-short) var(--ease-out);
}

.chevron.is-open {
  transform: rotate(180deg);
}

.lang-menu {
  padding: var(--space-2xs);
  border: var(--rule-hair) solid var(--color-rule);
  border-radius: var(--radius-input);
  background: var(--color-paper);
  box-shadow: var(--shadow-card);
}

.lang-item {
  display: flex;
  white-space: nowrap;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  min-height: 44px;
  padding: 0 var(--space-sm);
  border-radius: calc(var(--radius-input) - 4px);
  color: var(--color-ink);
  font-size: var(--text-sm);
  text-align: left;
  transition: background-color var(--dur-micro) var(--ease-out);
}

.lang-item:hover {
  background: var(--color-paper-2);
}

.lang-item[aria-current="true"] {
  font-weight: 600;
  background: var(--color-teal-soft);
  color: var(--color-teal-soft-ink);
}

.menu-enter-active {
  transition: opacity var(--dur-short) var(--ease-out), transform var(--dur-short) var(--ease-out);
}

.menu-leave-active {
  transition: opacity 120ms var(--ease-in), transform 120ms var(--ease-in);
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

@media (prefers-reduced-motion: reduce) {
  .chevron,
  .menu-enter-active,
  .menu-leave-active {
    transition: none;
  }
}
</style>
