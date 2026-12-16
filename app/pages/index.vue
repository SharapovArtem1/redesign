<script setup lang="ts">
const publicAsset = usePublicAsset()

const aboutReveal = useTemplateRef<HTMLElement>('aboutReveal')
useScrollReveal(aboutReveal)
</script>

<template>
  <main>
    <HomeCarousel />

    <section id="about" ref="aboutReveal" aria-labelledby="about-title" class="osp-container py-10 lg:py-[60px]">
      <div data-reveal="fade-up" data-reveal-delay="short" class="grid overflow-hidden rounded-[28px] text-white md:grid-cols-[55%_45%]">
        <div class="relative z-1 grid content-center md:rounded-[28px] bg-osp-blue px-6 py-10 md:rounded-l-none lg:px-[42px] lg:py-[42px]">
          <p class="mb-[18px] text-[15px] leading-5 font-semibold text-osp-pale-accent">Об органе по сертификации персонала</p>
          <h2 id="about-title" class="text-[clamp(1.55rem,4vw,2.125rem)] leading-[1.18] font-bold tracking-[-0.012em]">Эффективное решение</h2>
          <span aria-hidden="true" class="mt-3 mb-[15px] block h-[3px] motion-marker w-[42px] rounded-full bg-osp-pale-accent" />
          <p class="max-w-[605px] text-base leading-[25px]">{{ accreditationSummary }}</p>
          <p class="mt-4 max-w-[605px] text-base leading-[25px]">
            Область аккредитации охватывает деятельность по сертификации специалистов по стандартизации, оценке соответствия и системам менеджмента.
          </p>
        </div>

        <div class="relative aspect-[3/2] overflow-hidden md:-ml-10 md:aspect-auto md:min-h-64 lg:min-h-[433px]">
          <img
            :src="publicAsset('/osp-media/v1/about.webp')"
            data-reveal="zoom-in"
            data-reveal-delay="long"
            width="800" height="800"
            alt=""
            loading="lazy"
            class="absolute inset-0 size-full object-cover object-[center_18%] md:object-[center_27%]"
          >
        </div>
      </div>
    </section>

    <CertificationAdvantages />
    <CertificationManagement />
  </main>
</template>
