<template>
  <UiContentSection>
    <div class="grid-12 gap-y-12">
      <div class="col-span-12 lg:col-span-7">
        <h2 class="min-w-0 break-words">{{ $t('home.project.title') }}</h2>
        <p class="lead mt-6 text-ink-2">{{ $t('home.project.description') }}</p>

        <div class="mt-12 border-t border-rule pt-10">
          <h3>{{ $t('projects.activeProject.title') }}</h3>
          <p class="mt-4 text-ink-2">{{ $t('projects.activeProject.intro') }}</p>
          <NuxtLink to="/projects" class="link mt-8 inline-flex min-h-[44px] items-center">
            {{ $t('home.project.viewDetails') }}
          </NuxtLink>
        </div>
      </div>

      <!-- The goal, set as the figure it is -->
      <aside class="well col-span-12 flex flex-col gap-8 self-start p-8 sm:p-10 lg:col-span-4 lg:col-start-9" :aria-label="$t('projects.activeProject.goalLabel')">
        <span class="tag tag--open self-start" role="status">{{ $t('projects.activeProject.badge') }}</span>
        <div>
          <p class="text-sm text-muted">{{ $t('projects.activeProject.goalLabel') }}</p>
          <p class="goal mt-2">{{ $t('projects.activeProject.goal') }}</p>
          <p class="mt-6 border-t border-rule pt-4 text-ink-2">{{ $t('projects.activeProject.location') }}</p>
        </div>
      </aside>
    </div>
  </UiContentSection>
</template>

<style scoped>
h2 {
  overflow-wrap: break-word;
  min-width: 0;
  text-wrap: balance;
}

.goal {
  font-family: var(--font-display);
  font-size: var(--text-display);
  font-weight: 600;
  line-height: 1;
  letter-spacing: var(--tracking-display);
  font-variant-numeric: tabular-nums;
  color: var(--color-ink);
  white-space: nowrap;
}
</style>
