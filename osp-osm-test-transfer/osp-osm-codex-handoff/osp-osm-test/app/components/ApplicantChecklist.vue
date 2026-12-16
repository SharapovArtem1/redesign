<script setup lang="ts">
defineProps<{ items: readonly string[] }>()
</script>

<template>
  <ul class="grid gap-[11px] text-[15px] leading-[23px] text-osp-description">
    <li v-for="item in items" :key="item" class="applicant-check relative pl-[31px]">{{ item }}</li>
  </ul>
</template>

<style scoped>
.applicant-check::before {
  position: absolute;
  inset-block-start: 4px;
  inset-inline-start: 5px;
  width: 7px;
  height: 12px;
  rotate: 45deg;
  border: solid var(--color-osp-accent);
  border-width: 0 1px 1px 0;
  content: '';
}
</style>
