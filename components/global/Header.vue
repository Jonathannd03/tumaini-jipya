<template>
  <header
    class="site-header sticky top-0 z-nav bg-paper"
    :class="isScrolled ? 'is-scrolled' : ''"
  >
    <div class="container">
      <div class="flex h-[72px] items-center justify-between gap-3 sm:gap-6">
        <!-- Wordmark -->
        <NuxtLink to="/" class="wordmark flex min-w-0 shrink items-center gap-2 rounded-input sm:gap-3 no-underline" :aria-label="`${ORGANIZATION.name}, ${$t('nav.home')}`">
          <img
            :src="ORGANIZATION.logoSmallPath"
            alt=""
            class="h-9 w-9 shrink-0 object-contain sm:h-10 sm:w-10"
            width="40"
            height="40"
          >
          <span class="flex min-w-0 items-baseline gap-1.5">
            <span class="truncate font-display text-lg font-semibold sm:text-xl tracking-tight text-ink">{{ ORGANIZATION.fullName }}</span>
            <span class="hidden text-sm text-muted sm:inline">e.V.</span>
          </span>
        </NuxtLink>

        <!-- Desktop navigation -->
        <nav class="hidden lg:block" :aria-label="$t('a11y.mainNavigation')">
          <ul class="flex items-center gap-7">
            <li v-for="link in NAVIGATION_LINKS" :key="link.href">
              <NuxtLink
                :to="link.href"
                class="nav-link"
                :aria-current="route.path === link.href ? 'page' : undefined"
              >
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <!-- Actions -->
        <div class="flex shrink-0 items-center gap-2 sm:gap-3">
          <div class="hidden sm:block">
            <UiLanguageSwitcher />
          </div>

          <NuxtLink to="/membership" class="link hidden text-sm xl:inline">
            {{ $t('nav.participate') }}
          </NuxtLink>

          <NuxtLink to="/donate#spenden" class="btn btn--quiet btn--sm">
            {{ $t('nav.donate') }}
          </NuxtLink>

          <!-- Mobile menu button -->
          <button
            type="button"
            class="menu-button inline-flex lg:hidden"
            :aria-label="$t('a11y.openMenu')"
            :aria-expanded="mobileMenuOpen"
            aria-controls="mobile-menu"
            @click="openMobileMenu"
          >
            <svg class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile menu: full-screen sheet, teleported to body so nothing in the
         header can become its containing block -->
    <Teleport to="body">
      <Transition name="sheet">
        <div
          v-if="mobileMenuOpen"
          id="mobile-menu"
          class="fixed inset-0 z-modal flex flex-col bg-paper lg:hidden"
          role="dialog"
          aria-modal="true"
          :aria-label="$t('a11y.mainNavigation')"
        >
          <div class="container flex h-[72px] items-center justify-between">
            <NuxtLink to="/" class="flex items-center gap-3 rounded-input no-underline" @click="closeMobileMenu">
              <img :src="ORGANIZATION.logoSmallPath" alt="" class="h-10 w-10 object-contain" width="40" height="40">
              <span class="font-display text-xl font-semibold tracking-tight text-ink">{{ ORGANIZATION.fullName }}</span>
            </NuxtLink>
            <button
              ref="closeButtonRef"
              type="button"
              class="menu-button inline-flex"
              :aria-label="$t('a11y.closeMenu')"
              @click="closeMobileMenu"
            >
              <svg class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav class="container flex-1 overflow-y-auto pb-10 pt-4" :aria-label="$t('a11y.mainNavigation')">
            <ul class="ruled">
              <li v-for="link in NAVIGATION_LINKS" :key="link.href">
                <NuxtLink
                  :to="link.href"
                  class="sheet-link"
                  :aria-current="route.path === link.href ? 'page' : undefined"
                  @click="closeMobileMenu"
                >
                  {{ link.label }}
                </NuxtLink>
              </li>
            </ul>

            <div class="mt-8 sm:hidden">
              <UiLanguageSwitcher />
            </div>

            <div class="mt-8 grid gap-3 sm:grid-cols-2">
              <NuxtLink to="/donate#spenden" class="btn btn--give w-full" @click="closeMobileMenu">
                {{ $t('nav.donate') }}
              </NuxtLink>
              <NuxtLink to="/membership" class="btn btn--quiet w-full" @click="closeMobileMenu">
                {{ $t('nav.participate') }}
              </NuxtLink>
            </div>
          </nav>
        </div>
      </Transition>
    </Teleport>
  </header>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted, nextTick } from 'vue';

const { NAVIGATION_LINKS, ORGANIZATION } = useConstants();
const route = useRoute();

const mobileMenuOpen = ref(false);
const closeButtonRef = ref(null);
const isScrolled = ref(false);

const openMobileMenu = async () => {
  mobileMenuOpen.value = true;
  await nextTick();
  closeButtonRef.value?.focus();
};

const closeMobileMenu = () => {
  mobileMenuOpen.value = false;
};

// Lock body scroll while the overlay is open
watch(mobileMenuOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : '';
});

const onScroll = () => {
  isScrolled.value = window.scrollY > 8;
};

const onKeydown = (event) => {
  if (event.key === 'Escape' && mobileMenuOpen.value) {
    closeMobileMenu();
  }
};

onMounted(() => {
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  document.addEventListener('keydown', onKeydown);
});

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll);
  document.removeEventListener('keydown', onKeydown);
  document.body.style.overflow = '';
});
</script>

<style scoped>
.site-header {
  box-shadow: inset 0 -1px 0 var(--color-rule);
  transition: box-shadow var(--dur-short) var(--ease-out);
}

.site-header.is-scrolled {
  box-shadow: inset 0 -1px 0 var(--color-rule-strong);
}

.wordmark:focus-visible,
.menu-button:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}

.nav-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-ink-2);
  text-decoration: none;
  white-space: nowrap;
  transition: color var(--dur-micro) var(--ease-out);
}

.nav-link::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 8px;
  height: 2px;
  background: var(--color-teal);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform var(--dur-short) var(--ease-out);
}

.nav-link:hover {
  color: var(--color-ink);
}

.nav-link[aria-current="page"] {
  color: var(--color-ink);
}

.nav-link[aria-current="page"]::after,
.nav-link:hover::after {
  transform: scaleX(1);
}

.nav-link:active {
  color: var(--color-teal-deep);
}

.nav-link:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
  border-radius: 2px;
}

.menu-button {
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: var(--radius-input);
  color: var(--color-ink);
  transition: background-color var(--dur-micro) var(--ease-out);
}

.menu-button:hover {
  background: var(--color-paper-2);
}

.menu-button:active {
  background: var(--color-paper-3);
}

.sheet-link {
  display: flex;
  align-items: center;
  min-height: 64px;
  font-family: var(--font-display);
  font-size: var(--text-xl);
  font-weight: 600;
  letter-spacing: var(--tracking-display);
  color: var(--color-ink);
  text-decoration: none;
  transition: color var(--dur-micro) var(--ease-out);
}

.sheet-link:hover,
.sheet-link[aria-current="page"] {
  color: var(--color-teal);
}

.sheet-link:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: -2px;
}

.sheet-enter-active {
  transition: opacity var(--dur-short) var(--ease-out);
}

.sheet-leave-active {
  transition: opacity 150ms var(--ease-in);
}

.sheet-enter-from,
.sheet-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .nav-link::after,
  .site-header,
  .sheet-enter-active,
  .sheet-leave-active {
    transition: none;
  }
}
</style>
