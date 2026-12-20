<template>
  <UiContentSection padding="tight">
    <UiSectionHeader
      :title="$t('home.news.title')"
      :description="$t('home.news.description')"
    />

    <!-- TODO Phase 4: replace these placeholder rows with the latest 3 real blog posts -->
    <ul class="ruled">
      <li v-for="item in items" :key="item.key" class="news-row grid-12 gap-y-3">
        <p class="col-span-12 text-sm text-muted md:col-span-3">{{ $t(item.tagKey) }}</p>
        <h3 class="col-span-12 md:col-span-4">{{ $t(item.titleKey) }}</h3>
        <p class="col-span-12 text-ink-2 md:col-span-4">{{ $t(item.descriptionKey) }}</p>
        <p class="col-span-12 md:col-span-1 md:justify-self-end">
          <span class="tag tag--later">{{ $t('home.news.comingSoon') }}</span>
        </p>
      </li>
    </ul>
  </UiContentSection>
</template>

<script setup>
const items = [
  {
    key: 'education',
    tagKey: 'mission.education.title',
    titleKey: 'projects.educationCenter.title',
    descriptionKey: 'projects.educationCenter.description'
  },
  {
    key: 'climate',
    tagKey: 'mission.climate.title',
    titleKey: 'projects.climateInitiative.title',
    descriptionKey: 'projects.climateInitiative.description'
  },
  {
    key: 'humanitarian',
    tagKey: 'mission.humanitarian.title',
    titleKey: 'projects.emergencyAid.title',
    descriptionKey: 'projects.emergencyAid.description'
  }
];
</script>

<style scoped>
.news-row {
  align-items: baseline;
  padding-block: var(--space-xl);
}
</style>
