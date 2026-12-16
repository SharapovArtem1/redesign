<script setup lang="ts">
const publicAsset = usePublicAsset()
</script>

<template>
  <NuxtLink to="/" aria-label="ОСП ОСМ, главная" class="inline-flex shrink-0 items-center gap-[7px]">
    <img :src="publicAsset('/osp-header/logo-symbol.svg')" width="55" height="55" alt="">
    <span class="space-y-1">
      <img :src="publicAsset('/osp-header/logo-name.svg')" width="132" height="19" alt="">
      <img :src="publicAsset('/osp-header/logo-tagline.svg')" width="226" height="12" alt="">
    </span>
  </NuxtLink>
</template>
