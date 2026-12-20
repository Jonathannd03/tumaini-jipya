<template>
  <UiContentSection>
    <!-- TODO: Replace with a real founder quote approved by Jonathan Ndinga -->
    <figure class="grid-12 gap-y-8">
      <blockquote class="quote col-span-12 lg:col-span-10">
        „{{ $t('home.story.quote') }}“
      </blockquote>
      <figcaption class="col-span-12">
        <span class="block font-semibold text-ink">{{ BOARD_MEMBERS.chair }}</span>
        <span class="block text-muted">{{ $t('home.story.quoteRole') }}</span>
      </figcaption>
    </figure>

    <div class="grid-12 mt-16 gap-y-8 border-t border-rule pt-12">
      <h2 class="col-span-12 lg:col-span-5">{{ $t('home.story.title') }}</h2>
      <div class="col-span-12 flex flex-col gap-4 text-ink-2 lg:col-span-6 lg:col-start-7">
        <p>{{ $t('home.story.p1') }}</p>
        <p>{{ $t('home.story.p2') }}</p>
        <NuxtLink to="/about-us" class="link mt-4 inline-flex min-h-[44px] items-center self-start">
          {{ $t('home.story.learnMore') }}
        </NuxtLink>
      </div>
    </div>
  </UiContentSection>
</template>

<script setup>
const { BOARD_MEMBERS } = useConstants();
</script>

<style scoped>
.quote {
  max-width: 26ch;
  font-family: var(--font-display);
  font-size: var(--text-section);
  font-weight: 600;
  line-height: 1.12;
  letter-spacing: var(--tracking-display);
  color: var(--color-ink);
  text-wrap: balance;
  overflow-wrap: break-word;
  min-width: 0;
}

@media (min-width: 60rem) {
  .quote {
    text-indent: -0.45em;
  }
}
</style>
