<template>
  <UiContentSection>
    <UiSectionHeader
      :title="$t('home.missionIntro.title')"
      :description="$t('home.missionIntro.description')"
    />

    <!-- Three areas side by side, each opening on an ink rule; no boxes, no icon tiles -->
    <ul class="grid grid-cols-1 gap-x-8 gap-y-14 lg:grid-cols-3">
      <li v-for="area in MISSION_AREAS" :key="area.id" class="area flex flex-col lg:min-h-[260px]">
        <h3 class="area__title">{{ area.title }}</h3>
        <p class="mt-4 flex-1 text-ink-2">{{ area.description }}</p>
        <NuxtLink to="/projects" class="link mt-4 inline-flex min-h-[44px] items-center self-start">
          {{ $t('mission.learnMore') }}<span class="visually-hidden">: {{ area.title }}</span>
        </NuxtLink>
      </li>
    </ul>
  </UiContentSection>
</template>

<script setup>
const { MISSION_AREAS } = useConstants();
</script>

<style scoped>
.area {
  padding-top: var(--space-lg);
  border-top: 2px solid var(--color-rule-strong);
}

.area__title {
  font-size: var(--text-2xl);
  line-height: 1.1;
}
</style>
