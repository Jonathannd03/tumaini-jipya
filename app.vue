<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup>
// The document's language follows the chosen locale (screen readers, hyphenation)
const { locale } = useI18n();
useHead({
  htmlAttrs: {
    lang: () => locale.value
  }
});
</script>
