<template>
  <div>
    <UiPageHero
      :badge="$t('donate.badge')"
      :title="$t('donate.title')"
      :highlighted-text="$t('donate.titleHighlight')"
      :description="$t('donate.description')"
    />

    <!-- The giving action leads: betterplace as the one amber button, PayPal beside it, not yet open -->
    <section id="spenden" class="methods section--s bg-paper">
      <div class="container">
        <UiSectionHeader
          :title="$t('donate.methods.title')"
          :description="$t('donate.methods.description')"
        />

        <div class="grid-12 gap-y-12">
          <!-- betterplace.org: active -->
          <div class="betterplace col-span-12 flex flex-col sm:well sm:p-10 lg:col-span-7">
            <div class="flex flex-wrap items-center gap-x-4 gap-y-3">
              <h3>{{ $t('donate.methods.betterplace.title') }}</h3>
              <span class="tag tag--open">{{ $t('donate.methods.betterplace.badge') }}</span>
            </div>
            <p class="mt-4 max-w-[52ch] flex-1 text-ink-2">
              {{ $t('donate.methods.betterplace.description') }}
            </p>
            <a
              :href="DONATION_LINKS.betterplace"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn--give give mt-10 sm:self-start"
            >
              {{ $t('donate.methods.betterplace.button') }}
              <svg class="hidden h-4 w-4 shrink-0 sm:block" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>

          <!-- PayPal: not yet available -->
          <div class="paypal col-span-12 flex flex-col lg:col-span-4 lg:col-start-9">
            <div class="flex flex-wrap items-center gap-x-4 gap-y-3">
              <h3>{{ $t('donate.methods.paypal.title') }}</h3>
              <span id="paypal-later" class="tag tag--later">{{ $t('donate.methods.paypal.comingSoon') }}</span>
            </div>
            <p class="mt-4 flex-1 text-ink-2">
              {{ $t('donate.methods.paypal.description') }}
            </p>
            <button
              type="button"
              disabled
              aria-describedby="paypal-later"
              class="btn btn--quiet mt-10 self-start"
            >
              {{ $t('donate.methods.paypal.button') }}
            </button>
          </div>

          <!-- Tax notice: legal text, kept word for word -->
          <div class="tax col-span-12 grid-12 gap-y-3">
            <h3 class="tax__title col-span-12 lg:col-span-4">{{ $t('donate.taxNotice.title') }}</h3>
            <p class="col-span-12 text-ink-2 lg:col-span-7 lg:col-start-6">
              {{ $t('donate.taxNotice.text') }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- What a gift goes to: the three areas, each opening on an ink rule -->
    <UiContentSection background="tinted">
      <UiSectionHeader
        :title="$t('donate.impact.title')"
        :description="$t('donate.impact.description')"
      />

      <ul class="grid grid-cols-1 gap-x-8 gap-y-12 lg:grid-cols-3">
        <li v-for="area in areas" :key="area.key" class="area">
          <h3 class="area__title">{{ $t(`mission.${area.key}.title`) }}</h3>
          <p class="mt-4 text-ink-2">{{ $t(`donate.impact.${area.key}`) }}</p>
        </li>
      </ul>
    </UiContentSection>

    <UiContentSection padding="tight">
      <UiCtaBanner
        :title="$t('donate.newsletter.title')"
        :description="$t('donate.newsletter.description')"
        :primary-text="$t('donate.newsletter.contactUs')"
        primary-link="/contact"
        :secondary-text="$t('nav.participate')"
        secondary-link="/membership"
      />
    </UiContentSection>
  </div>
</template>

<script setup>
const { DONATION_LINKS } = useConstants();

const areas = [{ key: 'humanitarian' }, { key: 'climate' }, { key: 'education' }];
</script>

<style scoped>
h3 {
  overflow-wrap: break-word;
  min-width: 0;
}

/* Straight on from the hero's hairline, so the give button sits near the fold */
.methods {
  padding-top: var(--space-2xl);
}

.paypal {
  padding-top: var(--space-lg);
  border-top: var(--rule-hair) solid var(--color-rule);
}

/* On a phone the betterplace block opens on an ink rule and its button
   takes the full width, so the long label stays on one line */
@media (max-width: 39.99rem) {
  .betterplace {
    padding-top: var(--space-lg);
    border-top: 2px solid var(--color-rule-strong);
  }

  .give {
    padding-inline: var(--space-sm);
  }
}

.tax {
  margin-top: var(--space-xl);
  padding-top: var(--space-lg);
  border-top: 2px solid var(--color-rule-strong);
}

.tax__title {
  font-size: var(--text-lg);
  line-height: 1.3;
}

.area {
  padding-top: var(--space-lg);
  border-top: 2px solid var(--color-rule-strong);
}

.area__title {
  font-size: var(--text-2xl);
  line-height: 1.1;
}
</style>
