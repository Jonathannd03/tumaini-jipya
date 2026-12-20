<template>
  <section class="hero">
    <div class="container">
      <div class="grid-12 hero__grid">
        <!-- The words: headline, one sentence, the two actions -->
        <div class="hero__copy col-span-12 lg:col-span-6">
          <h1 class="hero__title">
            {{ $t('home.hero.title') }}
          </h1>
          <p class="lead mt-8 max-w-[34ch] text-ink-2">
            {{ $t('home.hero.subline') }}
          </p>
          <div class="mt-10 flex flex-wrap gap-3">
            <NuxtLink to="/donate#spenden" class="btn btn--give">
              {{ $t('home.hero.donateNow') }}
            </NuxtLink>
            <NuxtLink to="/membership" class="btn btn--quiet">
              {{ $t('home.hero.becomeMember') }}
            </NuxtLink>
          </div>
          <p class="mt-6 text-sm text-muted">{{ $t('home.hero.trust1') }}</p>
        </div>

        <!-- The hero's own photograph (hands holding a seedling), framed at a size
             the file can hold: never wider than 30rem, so it stays sharp.
             TODO: Replace hope_bg.jpg with a higher-resolution version (currently 520x260);
             with a 1600px+ file the frame can grow -->
        <figure
          class="photo hero__photo col-span-12 lg:col-span-6"
          data-slot="hero"
          data-alt=""
        >
          <img
            src="/images/hope_bg.jpg"
            width="520"
            height="260"
            alt=""
            fetchpriority="high"
          >
        </figure>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero__grid {
  align-items: center;
  row-gap: var(--space-2xl);
  padding-block: var(--space-3xl) var(--space-4xl);
  border-bottom: var(--rule-hair) solid var(--color-rule);
}

.hero__copy {
  min-width: 0;
}

.hero__title {
  max-width: 12ch;
  font-size: var(--text-display);
  line-height: 1.02;
  overflow-wrap: break-word;
  min-width: 0;
}

/* The frame is sized to the file, not to the screen */
.hero__photo {
  justify-self: end;
  width: 100%;
  max-width: 30rem;
  aspect-ratio: 3 / 2;
  margin: 0;
}

.hero__photo > img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 62% 20%;
}

@media (max-width: 60rem) {
  .hero__grid {
    padding-block: var(--space-xl) var(--space-2xl);
    row-gap: var(--space-xl);
  }

  .hero__photo {
    justify-self: start;
  }
}
</style>
