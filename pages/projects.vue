<template>
  <div>
    <UiPageHero
      :badge="$t('projects.badge')"
      :title="$t('projects.title')"
      :highlighted-text="$t('projects.titleHighlight')"
      :description="$t('projects.description')"
    />

    <!-- Active project: the text beside the project photograph -->
    <UiContentSection padding="loose">
      <div class="grid-12 items-center gap-y-12">
        <div class="col-span-12 lg:col-span-6">
          <h2 class="project-title">{{ $t('projects.activeProject.title') }}</h2>
          <div class="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span class="tag tag--open" role="status">{{ $t('projects.activeProject.badge') }}</span>
            <span class="text-ink-2">{{ $t('projects.activeProject.location') }}</span>
          </div>
          <p class="lead mt-8 text-ink-2">{{ $t('projects.activeProject.intro') }}</p>
        </div>

        <figure class="photo project-photo col-span-12 lg:col-span-6 lg:col-start-7">
          <img
            src="/images/projekt-1280.jpg"
            srcset="/images/projekt-1280.jpg 1280w, /images/projekt-2400.jpg 2400w"
            sizes="(min-width: 60rem) 48vw, 100vw"
            width="2400"
            height="1600"
            :alt="$t('projects.activeProject.title')"
          >
        </figure>
      </div>

      <!-- The goal, set as the figure it is, with the one action -->
      <div class="grid-12 mt-16 lg:mt-24">
        <div class="well goal-well col-span-12">
          <div>
            <p class="text-muted">{{ $t('projects.activeProject.goalLabel') }}</p>
            <p class="goal mt-2">{{ $t('projects.activeProject.goal') }}</p>
          </div>
          <a
            :href="DONATION_LINKS.betterplace"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn--give goal-well__action"
          >
            {{ $t('projects.activeProject.donateButton') }}
          </a>
        </div>
      </div>
    </UiContentSection>

    <!-- Problem, people, approach as rows -->
    <UiContentSection background="tinted">
      <div class="ruled">
        <div class="grid-12 detail-row gap-y-4">
          <h3 class="col-span-12 lg:col-span-4">{{ $t('projects.activeProject.problem.title') }}</h3>
          <p class="col-span-12 text-ink-2 lg:col-span-7 lg:col-start-6">{{ $t('projects.activeProject.problem.text') }}</p>
        </div>

        <div class="grid-12 detail-row gap-y-4">
          <h3 class="col-span-12 lg:col-span-4">{{ $t('projects.activeProject.who.title') }}</h3>
          <p class="col-span-12 text-ink-2 lg:col-span-7 lg:col-start-6">{{ $t('projects.activeProject.who.text') }}</p>
        </div>

        <div class="grid-12 detail-row gap-y-4">
          <h3 class="col-span-12 lg:col-span-4">{{ $t('projects.activeProject.approach.title') }}</h3>
          <ol class="steps col-span-12 text-ink-2 lg:col-span-7 lg:col-start-6">
            <li v-for="step in ['step1', 'step2', 'step3']" :key="step">
              {{ $t(`projects.activeProject.approach.${step}`) }}
            </li>
          </ol>
        </div>
      </div>
    </UiContentSection>

    <!-- Planned projects: an index of goals, none of them started -->
    <UiContentSection>
      <div class="grid-12 mb-12 lg:mb-16">
        <h2 class="col-span-12 lg:col-span-8">{{ $t('projects.plannedTitle') }}</h2>
      </div>

      <ul class="ruled">
        <li v-for="project in projects" :key="project.key" class="grid-12 planned-row gap-y-4">
          <div class="col-span-12 lg:col-span-6">
            <h3>{{ $t(`projects.${project.key}.title`) }}</h3>
            <p class="mt-3 text-ink-2">{{ $t(`projects.${project.key}.description`) }}</p>
          </div>
          <div class="col-span-6 lg:col-span-3 lg:col-start-8">
            <p class="text-sm text-muted">{{ $t('projects.plannedBeneficiaries') }}</p>
            <p class="planned-figure mt-1">{{ project.beneficiaries }}</p>
          </div>
          <div class="col-span-6 flex flex-col items-start gap-2 lg:col-span-2">
            <span class="tag tag--later">{{ $t('projects.inPlanning') }}</span>
            <span class="text-sm text-muted">{{ $t('projects.comingSoon') }}</span>
          </div>
        </li>
      </ul>
    </UiContentSection>

    <UiContentSection background="tinted" padding="tight">
      <UiCtaBanner
        :title="$t('projects.interestedText')"
        :primary-text="$t('projects.contactUs')"
        primary-link="/contact"
        :secondary-text="$t('nav.donate')"
        secondary-link="/donate#spenden"
      />
    </UiContentSection>
  </div>
</template>

<script setup>
const { DONATION_LINKS } = useConstants();

// Planned beneficiaries are goals for projects not yet started.
const projects = [
  { key: 'educationCenter', beneficiaries: 150 },
  { key: 'climateInitiative', beneficiaries: 500 },
  { key: 'emergencyAid', beneficiaries: 300 }
];
</script>

<style scoped>
h2 {
  overflow-wrap: break-word;
  min-width: 0;
  text-wrap: balance;
}

/* The betterplace link is a plain <a>: its states repeat the .btn ones */
.goal-well .btn:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}

.goal-well .btn:active {
  transform: translateY(1px);
}

.project-title {
  overflow-wrap: break-word;
  min-width: 0;
}

.project-photo {
  position: relative;
  overflow: hidden;
  aspect-ratio: 4 / 3;
}

.project-photo > img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 30%;
  border-radius: var(--radius-card);
}

@media (min-width: 60rem) {
  .project-photo {
    min-height: 440px;
  }
}

.detail-row {
  align-items: baseline;
  padding-block: var(--space-2xl);
}

.steps {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  padding-left: 1.25em;
  list-style: decimal;
}

.steps > li::marker {
  color: var(--color-muted);
  font-variant-numeric: tabular-nums;
}

.goal-well {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-xl);
  padding: var(--space-lg);
}

/* On a phone the well tightens and the button takes the full width, so the long label stays on one line */
@media (max-width: 40rem) {
  .goal-well {
    padding: var(--space-md);
  }

  .goal-well__action {
    width: 100%;
    padding-inline: var(--space-sm);
  }
}

@media (max-width: 22rem) {
  .goal-well__action {
    font-size: var(--text-sm);
  }
}

@media (min-width: 40rem) {
  .goal-well {
    padding: var(--space-2xl);
  }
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

.planned-row {
  align-items: baseline;
  padding-block: var(--space-xl);
}

.planned-figure {
  font-family: var(--font-display);
  font-size: var(--text-3xl);
  font-weight: 600;
  line-height: 1;
  letter-spacing: var(--tracking-display);
  font-variant-numeric: tabular-nums;
  color: var(--color-ink);
}
</style>
