<script setup lang="ts">
const publicAsset = usePublicAsset()

useHead({
  link: [{ rel: 'icon', type: 'image/svg+xml', href: publicAsset('/osp-header/logo-symbol.svg') }],
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
