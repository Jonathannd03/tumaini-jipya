<template>
  <div>
    <UiPageHero
      :title="$t('impressum.title')"
      :description="$t('impressum.description')"
    />

    <!-- The legal notice as one long document: each part under a hairline,
         its heading on the left, the facts as a list on the right. -->
    <div class="section--s">
      <div class="container">
        <!-- Organization Info -->
        <section class="doc-part grid-12 gap-y-6">
          <header class="col-span-12 lg:col-span-4">
            <h2 class="doc-part__title">{{ $t('impressum.organization.title') }}</h2>
            <p class="mt-2 text-muted">{{ $t('impressum.organization.description') }}</p>
          </header>
          <dl class="col-span-12 lg:col-span-7 lg:col-start-6">
            <div class="fact">
              <dt class="fact__label">{{ $t('impressum.organization.name') }}</dt>
              <dd class="fact__value">{{ ORGANIZATION.name }}</dd>
            </div>
            <div class="fact">
              <dt class="fact__label">{{ $t('impressum.organization.address') }}</dt>
              <dd class="fact__value">
                {{ CONTACT_INFO.address.street }}<br />
                {{ CONTACT_INFO.address.city }}<br />
                {{ CONTACT_INFO.address.country }}
              </dd>
            </div>
            <div class="fact">
              <dt class="fact__label">{{ $t('impressum.organization.registration') }}</dt>
              <dd class="fact__value">
                {{ $t('impressum.organization.registrationDetail') }}<br />
                {{ $t('impressum.organization.court') }}: {{ ORGANIZATION.register.court }}<br />
                {{ $t('impressum.organization.number') }}: {{ ORGANIZATION.register.number }}
              </dd>
            </div>
            <div class="fact">
              <dt class="fact__label">{{ $t('impressum.organization.nonprofit') }}</dt>
              <dd class="fact__value">{{ $t('impressum.organization.nonprofitDetail') }}</dd>
            </div>
          </dl>
        </section>

        <!-- Board/Representatives -->
        <section class="doc-part grid-12 gap-y-6">
          <header class="col-span-12 lg:col-span-4">
            <h2 class="doc-part__title">{{ $t('impressum.board.title') }}</h2>
            <p class="mt-2 text-muted">{{ $t('impressum.board.description') }}</p>
          </header>
          <dl class="col-span-12 lg:col-span-7 lg:col-start-6">
            <div class="fact">
              <dt class="fact__label">{{ $t('impressum.board.chair') }}</dt>
              <dd class="fact__value">{{ BOARD_MEMBERS.chair }}</dd>
            </div>
            <div class="fact">
              <dt class="fact__label">{{ $t('impressum.board.viceChair') }}</dt>
              <dd class="fact__value">{{ BOARD_MEMBERS.viceChair }}</dd>
            </div>
            <div class="fact">
              <dt class="fact__label">{{ $t('impressum.board.treasurer') }}</dt>
              <dd class="fact__value">{{ BOARD_MEMBERS.treasurer }}</dd>
            </div>
          </dl>
        </section>

        <!-- Contact -->
        <section class="doc-part grid-12 gap-y-6">
          <header class="col-span-12 lg:col-span-4">
            <h2 class="doc-part__title">{{ $t('impressum.contact.title') }}</h2>
            <p class="mt-2 text-muted">{{ $t('impressum.contact.description') }}</p>
          </header>
          <dl class="col-span-12 lg:col-span-7 lg:col-start-6">
            <!-- TODO: Add a phone contact block here once the Verein has an official phone number -->
            <div class="fact">
              <dt class="fact__label">{{ $t('impressum.contact.email') }}</dt>
              <dd class="fact__value">
                <a :href="`mailto:${CONTACT_INFO.email}`" class="link break-all">{{ CONTACT_INFO.email }}</a>
              </dd>
            </div>
            <div class="fact">
              <dt class="fact__label">{{ $t('impressum.contact.website') }}</dt>
              <dd class="fact__value">
                <a href="https://www.tumaini-jipya.org" class="link">www.tumaini-jipya.org</a>
              </dd>
            </div>
          </dl>
        </section>

        <!-- Disclaimer -->
        <section class="doc-part grid-12 gap-y-6">
          <header class="col-span-12 lg:col-span-4">
            <h2 class="doc-part__title">{{ $t('impressum.disclaimer.title') }}</h2>
            <p class="mt-2 text-muted">{{ $t('impressum.disclaimer.description') }}</p>
          </header>
          <div class="prose-col col-span-12 lg:col-span-7 lg:col-start-6">
            <div>
              <h3 class="prose-col__head">{{ $t('impressum.disclaimer.content.title') }}</h3>
              <p class="mt-2">{{ $t('impressum.disclaimer.content.text') }}</p>
            </div>
            <div>
              <h3 class="prose-col__head">{{ $t('impressum.disclaimer.links.title') }}</h3>
              <p class="mt-2">{{ $t('impressum.disclaimer.links.text') }}</p>
            </div>
            <div>
              <h3 class="prose-col__head">{{ $t('impressum.disclaimer.copyright.title') }}</h3>
              <p class="mt-2">{{ $t('impressum.disclaimer.copyright.text') }}</p>
            </div>
          </div>
        </section>

        <!-- EU Dispute Resolution -->
        <section class="doc-part grid-12 gap-y-6">
          <header class="col-span-12 lg:col-span-4">
            <h2 class="doc-part__title">{{ $t('impressum.euDispute.title') }}</h2>
          </header>
          <div class="prose-col col-span-12 lg:col-span-7 lg:col-start-6">
            <p>{{ $t('impressum.euDispute.description') }}</p>
            <p>
              <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer" class="link break-all">
                https://ec.europa.eu/consumers/odr
              </a>
            </p>
            <p>{{ $t('impressum.euDispute.notParticipating') }}</p>
          </div>
        </section>

        <!-- Back to Home -->
        <div class="doc-end">
          <NuxtLink to="/" class="btn btn--quiet">
            {{ $t('impressum.backToHome') }}
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const { ORGANIZATION, CONTACT_INFO, BOARD_MEMBERS } = useConstants();
</script>

<style scoped>
.doc-part {
  padding-block: var(--space-xl);
  border-top: var(--rule-hair) solid var(--color-rule);
}

.doc-part:first-child {
  border-top: 0;
  padding-top: 0;
}

.doc-part__title {
  max-width: 20ch;
  font-size: var(--text-title);
  line-height: 1.2;
  overflow-wrap: break-word;
  min-width: 0;
}

/* The links keep the system's ring and press, stated here for the page */
.doc-part a:focus-visible,
.doc-end a:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}

.doc-part a:active {
  color: var(--color-teal-deep);
}

.fact {
  display: grid;
  grid-template-columns: minmax(0, 13rem) minmax(0, 1fr);
  gap: var(--space-2xs) var(--gap-columns);
  padding-block: var(--space-md);
}

.fact + .fact {
  border-top: var(--rule-hair) solid var(--color-rule);
}

.fact:first-child {
  padding-top: 0;
}

.fact:last-child {
  padding-bottom: 0;
}

.fact__label {
  font-size: var(--text-sm);
  color: var(--color-muted);
  padding-top: 0.15em;
}

.fact__value {
  color: var(--color-ink);
  line-height: 1.65;
  max-width: 60ch;
}

.prose-col {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
  max-width: 68ch;
  color: var(--color-ink-2);
  line-height: 1.7;
}

.prose-col__head {
  font-family: var(--font-body);
  font-size: var(--text-md);
  font-weight: 600;
  letter-spacing: 0;
  color: var(--color-ink);
}

.doc-end {
  padding-top: var(--space-xl);
  border-top: var(--rule-hair) solid var(--color-rule);
}

@media (max-width: 40rem) {
  .fact {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
