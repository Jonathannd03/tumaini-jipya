<template>
  <div>
    <UiPageHero
      :title="$t('datenschutz.title')"
      :description="$t('datenschutz.description')"
    />

    <!-- TODO: Have this privacy policy reviewed by a legal professional before launch -->
    <div class="section--s">
      <div class="container">
        <section v-for="section in sections" :key="section.key" class="doc-part grid-12 gap-y-4">
          <h2 class="doc-part__title col-span-12 lg:col-span-4">
            {{ $t(`datenschutz.${section.key}.title`) }}
          </h2>
          <p class="doc-part__text col-span-12 lg:col-span-7 lg:col-start-6">
            {{ $t(`datenschutz.${section.key}.text`) }}
          </p>
        </section>

        <div class="doc-part grid-12">
          <p class="doc-part__text col-span-12 lg:col-span-7 lg:col-start-6">
            {{ $t('datenschutz.questions') }}
            <a :href="`mailto:${CONTACT_INFO.email}`" class="link whitespace-nowrap">{{ CONTACT_INFO.email }}</a>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const { CONTACT_INFO } = useConstants();

const sections = [
  { key: 'responsible' },
  { key: 'hosting' },
  { key: 'contactForm' },
  { key: 'cookies' },
  { key: 'rights' }
];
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

.doc-part__text {
  max-width: 68ch;
  color: var(--color-ink-2);
  line-height: 1.7;
}
</style>
