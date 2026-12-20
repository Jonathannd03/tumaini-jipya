<template>
  <!-- One quiet line after the close: who to write to. Sits inside the
       closing section, under the CtaBanner. -->
  <div class="grid-12 mt-16 items-center gap-y-6 border-t border-rule pt-8">
    <div class="col-span-12 lg:col-span-6">
      <h3>{{ $t('home.contactStrip.title') }}</h3>
      <p class="mt-2 text-ink-2">{{ $t('home.contactStrip.description') }}</p>
    </div>
    <div class="col-span-12 lg:col-span-5 lg:col-start-8">
      <NuxtLink to="/contact" class="btn btn--quiet">
        {{ $t('home.contactStrip.cta') }}
      </NuxtLink>
    </div>
  </div>
</template>
