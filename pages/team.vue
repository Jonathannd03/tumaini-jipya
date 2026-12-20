<template>
  <div>
    <UiPageHero
      :badge="$t('team.badge')"
      :title="$t('team.title')"
      :highlighted-text="$t('team.titleHighlight')"
      :description="$t('team.description')"
    />

    <!-- Vorstand: three people set in type, no portraits -->
    <UiContentSection>
      <UiSectionHeader
        :title="$t('team.board.title')"
        :description="$t('team.board.description')"
      />

      <ul class="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-3">
        <li v-for="member in boardMembers" :key="member.key" class="person flex flex-col">
          <h3 class="person__name">{{ BOARD_MEMBERS[member.key] }}</h3>
          <p class="mt-3 font-semibold text-ink">{{ $t(`team.board.${member.key}`) }}</p>
          <p class="mt-6 border-t border-rule pt-4 text-ink-2">{{ $t(member.duty) }}</p>
        </li>
      </ul>

      <!-- Statute reference, kept as a footnote -->
      <p class="mt-12 text-sm text-muted">{{ $t('team.board.badge') }}</p>
    </UiContentSection>

    <!-- Amtszeit und Aufgaben -->
    <UiContentSection background="tinted" padding="tight">
      <div class="grid-12 gap-y-6">
        <h2 class="col-span-12 lg:col-span-5">{{ $t('team.board.termInfo.title') }}</h2>
        <div class="col-span-12 flex flex-col gap-6 lg:col-span-6 lg:col-start-7">
          <p class="lead text-ink-2">{{ $t('team.board.termInfo.description') }}</p>
          <p class="text-sm text-muted">{{ $t('team.board.termInfo.statute') }}</p>
        </div>
      </div>
    </UiContentSection>

    <!-- Mitgliederversammlung: the head, then its rules as rows -->
    <UiContentSection>
      <UiSectionHeader
        :title="$t('team.assembly.title')"
        :description="$t('team.assembly.description')"
      />

      <div class="ruled">
        <article class="grid-12 assembly-row gap-y-4">
          <div class="col-span-12 lg:col-span-5">
            <h3>{{ $t('team.assembly.regular.title') }}</h3>
            <p class="mt-2 font-semibold text-ink">{{ $t('team.assembly.regular.description') }}</p>
          </div>
          <div class="col-span-12 lg:col-span-6 lg:col-start-7">
            <p class="text-ink-2">{{ $t('team.assembly.regular.detail') }}</p>
            <p class="mt-4 text-sm text-muted">§ 9 Absatz 1</p>
          </div>
        </article>

        <article class="grid-12 assembly-row gap-y-4">
          <div class="col-span-12 lg:col-span-5">
            <h3>{{ $t('team.assembly.voting.title') }}</h3>
            <p class="mt-2 font-semibold text-ink">{{ $t('team.assembly.voting.description') }}</p>
          </div>
          <div class="col-span-12 lg:col-span-6 lg:col-start-7">
            <ul class="flex flex-col gap-2 text-ink-2">
              <li>{{ $t('team.assembly.voting.simpleMajority') }}</li>
              <li>{{ $t('team.assembly.voting.twoThirdsMajority') }}</li>
            </ul>
            <p class="mt-4 text-sm text-muted">§ 9 Absatz 2</p>
          </div>
        </article>
      </div>
    </UiContentSection>

    <!-- CTA Section -->
    <UiContentSection background="tinted" padding="tight">
      <UiCtaBanner
        :title="$t('team.joinTeam')"
        :description="$t('team.joinDescription')"
        :primary-text="$t('team.becomeMember')"
        primary-link="/membership"
        :secondary-text="$t('nav.contact')"
        secondary-link="/contact"
      />
    </UiContentSection>
  </div>
</template>

<script setup>
const { ORGANIZATION, BOARD_MEMBERS } = useConstants();

const boardMembers = [
  { key: 'chair', duty: 'team.board.representativeAccording' },
  { key: 'viceChair', duty: 'team.board.representativeAccording' },
  { key: 'treasurer', duty: 'team.board.treasuryManagement' }
];
</script>

<style scoped>
h2 {
  overflow-wrap: break-word;
  min-width: 0;
  text-wrap: balance;
}

.person {
  padding-top: var(--space-lg);
  border-top: 2px solid var(--color-rule-strong);
}

.person__name {
  font-size: var(--text-2xl);
  line-height: 1.1;
  overflow-wrap: break-word;
  min-width: 0;
}

.assembly-row {
  padding-block: var(--space-xl);
}
</style>
