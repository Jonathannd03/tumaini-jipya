<template>
  <div>
    <UiPageHero
      :badge="$t('aboutUs.badge')"
      :title="$t('aboutUs.title')"
      :highlighted-text="$t('aboutUs.titleHighlight')"
      :description="$t('aboutUs.intro1')"
    />

    <!-- The aim, set as one statement -->
    <UiContentSection padding="tight">
      <div class="grid-12">
        <p class="statement col-span-12 lg:col-span-10">
          {{ $t('aboutUs.intro2') }}
        </p>
      </div>
    </UiContentSection>

    <!-- Values: one row each, the word on the left, its line on the right -->
    <UiContentSection background="tinted">
      <ul class="ruled">
        <li v-for="value in values" :key="value.key" class="grid-12 value-row gap-y-4">
          <h2 class="value-row__title col-span-12 lg:col-span-5">{{ $t(`aboutUs.${value.key}.title`) }}</h2>
          <p class="lead col-span-12 text-ink-2 lg:col-span-6 lg:col-start-7">
            {{ $t(`aboutUs.${value.key}.description`) }}
          </p>
        </li>
      </ul>

      <div class="grid-12 mt-10">
        <NuxtLink
          to="/team"
          class="link col-span-12 inline-flex min-h-[44px] items-center justify-self-start lg:col-span-6 lg:col-start-7"
        >
          {{ $t('aboutUs.learnMore') }}
        </NuxtLink>
      </div>
    </UiContentSection>

    <!-- CTA -->
    <UiContentSection padding="tight">
      <UiCtaBanner
        :title="`${$t('cta.title')} ${$t('cta.titleHighlight')}`"
        :description="$t('cta.description')"
        :primary-text="$t('cta.becomeMember')"
        primary-link="/membership"
        :secondary-text="$t('cta.contactUs')"
        secondary-link="/contact"
      />
    </UiContentSection>
  </div>
</template>

<script setup>
const values = [
  { key: 'transparency' },
  { key: 'sustainability' },
  { key: 'tolerance' }
];
</script>

<style scoped>
.statement {
  max-width: 30ch;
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

.value-row {
  align-items: baseline;
  padding-block: var(--space-xl);
}

.value-row__title {
  overflow-wrap: break-word;
  min-width: 0;
}
</style>
