<template>
  <div>
    <UiPageHero
      :badge="$t('membership.badge')"
      :title="$t('membership.title')"
      :highlighted-text="$t('membership.titleHighlight')"
      :description="$t('membership.description')"
    />

    <!-- The three kinds of membership as ruled rows: name, what it is, its three facts -->
    <section class="section bg-paper">
      <div class="container">
        <UiSectionHeader
          :title="$t('membership.types.title')"
          :description="$t('membership.types.description')"
        />

        <ul class="ruled">
          <li v-for="type in types" :key="type.key" class="type grid-12 gap-y-4">
            <h3 class="col-span-12 lg:col-span-4">{{ $t(`membership.types.${type.key}.title`) }}</h3>
            <p class="col-span-12 text-ink-2 md:col-span-7 lg:col-span-4 lg:col-start-5">
              {{ $t(`membership.types.${type.key}.description`) }}
            </p>
            <ul class="type__facts col-span-12 md:col-span-4 md:col-start-9 lg:col-span-3 lg:col-start-10">
              <li v-for="fact in type.facts" :key="fact">
                {{ $t(`membership.types.${type.key}.${fact}`) }}
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </section>

    <!-- How to join: four steps, two by two (four across is too narrow for "Vorstandsentscheidung"), each a numeral over a hairline -->
    <UiContentSection background="tinted">
      <UiSectionHeader
        :title="$t('membership.process.title')"
        :description="$t('membership.process.description')"
      />

      <ol class="steps grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2">
        <li v-for="step in steps" :key="step" class="step">
          <h3>{{ $t(`membership.process.${step}.title`) }}</h3>
          <p class="mt-3 text-ink-2">{{ $t(`membership.process.${step}.description`) }}</p>
        </li>
      </ol>
    </UiContentSection>

    <UiContentSection padding="tight">
      <UiCtaBanner
        :title="$t('membership.questions.title')"
        :description="$t('membership.questions.description')"
      >
        <template #actions>
          <NuxtLink to="/contact" class="btn">
            {{ $t('membership.questions.contactUs') }}
          </NuxtLink>
          <a :href="`mailto:${CONTACT_INFO.email}`" class="btn btn--quiet">
            {{ $t('membership.questions.sendEmail') }}
          </a>
        </template>
      </UiCtaBanner>
    </UiContentSection>
  </div>
</template>

<script setup>
const { ORGANIZATION, CONTACT_INFO } = useConstants();

const types = [
  { key: 'regular', facts: ['votingRight', 'activeWork', 'fullEngagement'] },
  { key: 'supporting', facts: ['idealSupport', 'materialSupport', 'regularUpdates'] },
  { key: 'honorary', facts: ['contributionFree', 'specialRecognition', 'volunteer'] }
];

const steps = ['step1', 'step2', 'step3', 'step4'];
</script>

<style scoped>
h3 {
  overflow-wrap: break-word;
  min-width: 0;
}

.type {
  align-items: baseline;
  padding-block: var(--space-xl);
}

.type h3 {
  font-size: var(--text-2xl);
  line-height: 1.1;
}

.type__facts li {
  color: var(--color-ink);
  font-weight: 600;
}

.type__facts li + li {
  margin-top: var(--space-2xs);
}

/* The numerals are the list's own counter, set at display size */
.steps {
  counter-reset: step;
}

.step {
  counter-increment: step;
}

.step::before {
  content: counter(step);
  display: block;
  padding-bottom: var(--space-md);
  margin-bottom: var(--space-lg);
  border-bottom: var(--rule-hair) solid var(--color-rule-strong);
  font-family: var(--font-display);
  font-size: var(--text-display-s);
  font-weight: 600;
  line-height: 1;
  letter-spacing: var(--tracking-display);
  font-variant-numeric: tabular-nums;
  color: var(--color-ink);
}
</style>
