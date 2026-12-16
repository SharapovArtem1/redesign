<script setup lang="ts">
const title = ospLinks.standardization.label
useHead({ title: `${title} | ОСП ОСМ` })
</script>

<template>
  <main>
    <AboutBanner image="/osp-media/v1/standardization.webp" :title="title" registry />
    <ExpertRegistry :title="title" :records="standardizationExperts" />
  </main>
</template>
