<template>
  <footer class="site-footer bg-ink text-on-ink">
    <div class="container pb-10 pt-16 lg:pt-20">
      <!-- The statement -->
      <p class="statement">
        {{ $t('footer.missionSummary') }}
      </p>

      <!-- The links -->
      <div class="grid-12 mt-12 gap-y-10 border-t border-on-ink-rule pt-10">
        <div class="col-span-12 flex items-center gap-3 self-start sm:col-span-6 lg:col-span-3">
          <img :src="ORGANIZATION.logoSmallPath" alt="" class="h-11 w-11 object-contain" width="44" height="44">
          <span class="font-display text-xl font-semibold tracking-tight">{{ ORGANIZATION.name }}</span>
        </div>

        <nav class="col-span-6 lg:col-span-3" :aria-label="$t('a11y.footerNavigation')">
          <h3 class="footer-label">{{ $t('footer.quickLinks') }}</h3>
          <ul class="space-y-2">
            <li v-for="link in footerLinks" :key="link.href">
              <NuxtLink :to="link.href" class="footer-link">{{ link.label }}</NuxtLink>
            </li>
          </ul>
        </nav>

        <div class="col-span-6 lg:col-span-3">
          <h3 class="footer-label">{{ $t('footer.contact') }}</h3>
          <ul class="space-y-2">
            <li>
              <a :href="`mailto:${CONTACT_INFO.email}`" class="footer-link whitespace-nowrap">{{ CONTACT_INFO.email }}</a>
            </li>
            <li class="text-on-ink-muted">
              {{ CONTACT_INFO.address.street }}<br>
              {{ CONTACT_INFO.address.city }}
            </li>
            <li v-for="social in activeSocialLinks" :key="social.name">
              <a
                :href="social.url"
                target="_blank"
                rel="noopener noreferrer"
                class="footer-link"
              >{{ social.ariaLabel }}</a>
            </li>
          </ul>
        </div>

        <div class="col-span-12 sm:col-span-6 lg:col-span-3">
          <h3 class="footer-label">{{ $t('footer.vereinsregister.title') }}</h3>
          <dl class="space-y-2 text-on-ink-muted">
            <div>
              <dt class="text-sm">{{ $t('footer.vereinsregister.court') }}</dt>
              <dd class="text-on-ink">{{ ORGANIZATION.register.court }}</dd>
            </div>
            <div>
              <dt class="text-sm">{{ $t('footer.vereinsregister.number') }}</dt>
              <dd class="text-on-ink">{{ ORGANIZATION.register.number }}</dd>
            </div>
          </dl>
        </div>
      </div>

      <!-- The legal line -->
      <div class="mt-16 flex flex-col gap-4 border-t border-on-ink-rule pt-6 text-sm text-on-ink-muted sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {{ new Date().getFullYear() }} {{ ORGANIZATION.name }} {{ $t('footer.allRightsReserved') }}.</p>
        <ul class="flex flex-wrap items-center gap-x-6 gap-y-2">
          <li><span>{{ $t('footer.nonprofitRecognized') }}</span></li>
          <li>
            <NuxtLink to="/impressium" class="footer-link">{{ $t('footer.impressum') }}</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/datenschutz" class="footer-link">{{ $t('footer.datenschutz') }}</NuxtLink>
          </li>
        </ul>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { useI18n } from 'vue-i18n';
import { computed } from 'vue';

const { t } = useI18n();
const { SOCIAL_LINKS, CONTACT_INFO, ORGANIZATION } = useConstants();

// Only render social profiles that actually exist
const activeSocialLinks = computed(() => SOCIAL_LINKS.filter((social) => social.url && social.url !== '#'));

const footerLinks = computed(() => [
  { label: t('nav.aboutUs'), href: '/about-us' },
  { label: t('nav.projects'), href: '/projects' },
  { label: t('nav.team'), href: '/team' },
  // TODO Phase 4: add { label: t('nav.blog'), href: '/blog' } once the blog page has content
  { label: t('nav.membership'), href: '/membership' },
  { label: t('nav.donate'), href: '/donate' },
  { label: t('nav.contact'), href: '/contact' }
]);
</script>

<style scoped>
.statement {
  max-width: 40ch;
  font-family: var(--font-display);
  font-size: var(--text-title);
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: var(--tracking-display);
  text-wrap: balance;
  overflow-wrap: break-word;
  min-width: 0;
}

.footer-label {
  margin-bottom: var(--space-sm);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 400;
  letter-spacing: 0;
  color: var(--color-on-ink-muted);
}

.footer-link {
  color: var(--color-on-ink);
  text-decoration: underline;
  text-decoration-color: transparent;
  text-underline-offset: 0.22em;
  transition: text-decoration-color var(--dur-micro) var(--ease-out), color var(--dur-micro) var(--ease-out);
}

.footer-link:hover {
  text-decoration-color: var(--color-accent);
}

.footer-link:active {
  color: var(--color-accent);
}

.footer-link:focus-visible {
  outline: 2px solid var(--color-focus-on-ink);
  outline-offset: 2px;
  border-radius: 2px;
}

</style>
