<script setup lang="ts">
defineProps<{ id: string, centered?: boolean }>()
</script>

<template>
  <div :class="{ 'text-center': centered }">
    <h2 :id="id" class="text-[clamp(1.55rem,4vw,2.125rem)] leading-[1.18] font-bold tracking-[-0.012em]">
      <slot />
    </h2>
    <span aria-hidden="true" class="motion-marker mt-[11px] block h-[3px] w-[42px] rounded-full bg-osp-accent" :class="{ 'mx-auto': centered }" />
  </div>
</template>
