<template>
  <section class="section--s bg-paper-2">
    <div class="container">
      <div class="grid-12 gap-y-10">
        <div class="col-span-12 lg:col-span-4">
          <h2>{{ $t('home.stats.title') }}</h2>
          <p class="lead mt-6 text-ink-2">{{ $t('home.stats.description') }}</p>
        </div>

        <!-- Goals, not results: each row is a target for the first projects -->
        <dl class="ruled col-span-12 lg:col-span-7 lg:col-start-6">
          <div v-for="stat in stats" :key="stat.key" class="goal-row">
            <dt class="lead text-ink-2">{{ $t(`home.stats.${stat.key}`) }}</dt>
            <dd class="goal-row__figure">{{ formatNumber(stat.value) }}</dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>

<script setup>
const { locale } = useI18n();

// Projected targets for the first projects, not achieved results.
// TODO: Team must confirm these goal figures.
const stats = [
  { key: 'trees', value: 1000 },
  { key: 'children', value: 150 },
  { key: 'packages', value: 500 },
  { key: 'volunteers', value: 25 }
];

const formatNumber = (value) => new Intl.NumberFormat(locale.value).format(value);
</script>

<style scoped>
.goal-row {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
  align-items: baseline;
  gap: var(--gap-columns);
  padding-block: var(--space-lg);
}

.goal-row__figure {
  order: -1;
  font-family: var(--font-display);
  font-size: var(--text-section);
  font-weight: 600;
  line-height: 1;
  letter-spacing: var(--tracking-display);
  font-variant-numeric: tabular-nums;
  color: var(--color-ink);
}
</style>
