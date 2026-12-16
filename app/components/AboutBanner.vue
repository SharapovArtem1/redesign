<script setup lang="ts">
const publicAsset = usePublicAsset()

defineProps<{ image: `/${string}`, page?: string, title?: string, registry?: boolean, compactTitle?: boolean }>()
</script>

<template>
  <div class="osp-container pt-[33px]">
    <section class="grid overflow-hidden rounded-[28px] md:grid-cols-[55%_45%]">
      <div class="z-1 flex flex-col justify-center bg-osp-blue px-6 py-10 text-white md:rounded-r-[28px] lg:min-h-[403px] lg:px-[42px]">
        <span aria-hidden="true" class="mb-[17px] h-[3px] w-[42px] rounded-full bg-osp-pale-accent" />
        <h1 class="about-banner-title max-w-[410px] text-[clamp(1.75rem,4vw,2.75rem)] font-bold leading-[1.16] tracking-[-0.012em]" :class="{ 'registry-title': registry, 'registry-title-compact': compactTitle }">
          {{ title ?? 'Об органе по сертификации персонала' }}
        </h1>
        <nav aria-label="Хлебные крошки" class="mt-5 flex flex-wrap items-center gap-x-[10px] gap-y-1 text-[13px]">
          <NuxtLink to="/" class="font-semibold hover:underline">Главная</NuxtLink>
          <span aria-hidden="true" class="text-osp-pale-accent">|</span>
          <template v-if="page">
            <NuxtLink to="/about" class="font-semibold hover:underline">О нас</NuxtLink>
            <span aria-hidden="true" class="text-osp-pale-accent">|</span>
          </template>
          <template v-if="registry">
            <span class="font-semibold">Реестры</span>
            <span aria-hidden="true" class="text-osp-pale-accent">|</span>
          </template>
          <span aria-current="page">{{ page ?? title ?? 'Об органе по сертификации персонала' }}</span>
        </nav>
      </div>
      <img :src="publicAsset(image)" width="562" height="403" alt="" class="h-full min-h-48 w-full object-cover" fetchpriority="high">
    </section>
  </div>
</template>

<style scoped>
.registry-title {
  max-width: 100%;
  font-size: clamp(1.75rem, 3.5vw, 2.5rem);
}
.registry-title-compact {
  font-size: clamp(1.6rem, 3.2vw, 2.25rem);
}

@media (scripting: enabled) and (prefers-reduced-motion: no-preference) {
  .about-banner-title {
    animation: osp-zoom-in var(--motion-duration-enter) var(--motion-ease-enter) both;
  }
}
</style>
