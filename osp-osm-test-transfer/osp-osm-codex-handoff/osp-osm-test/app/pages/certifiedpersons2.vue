<script setup lang="ts">
const title = ospLinks.conformity.label
useHead({ title: `${title} | ОСП ОСМ` })
</script>

<template>
  <main>
    <AboutBanner image="/osp-media/v1/conformity.webp" :title="title" registry compact-title />
    <ExpertRegistry :title="title" :records="[]" />
  </main>
</template>
