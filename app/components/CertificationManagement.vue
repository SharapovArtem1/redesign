<script setup lang="ts">
const managementReveal = useTemplateRef<HTMLElement>('managementReveal')
useScrollReveal(managementReveal)
</script>

<template>
  <section id="management" ref="managementReveal" aria-labelledby="management-title" class="osp-container py-10 lg:min-h-[551px] lg:py-[62px]">
    <div data-reveal="fade-up" data-reveal-delay="short">
      <h2 id="management-title" class="text-center text-[clamp(1.55rem,4vw,2.125rem)] leading-[1.18] font-bold tracking-[-0.012em]">
        Руководство
      </h2>
      <span aria-hidden="true" class="mx-auto mt-[11px] block h-[3px] w-[42px] rounded-full bg-osp-accent motion-marker" />

      <EmployeeCard management name="Сироткин Ростислав Олегович" data-reveal="slide-up" data-reveal-delay="medium" class="mt-[26px] flex flex-col items-center gap-6 text-center sm:flex-row sm:gap-10 sm:text-left lg:gap-[69px]">
        <div>
          <h3 class="text-2xl leading-tight font-bold tracking-[-0.01em] lg:text-[30px]">Сироткин Ростислав Олегович</h3>
          <p class="mt-[14px] text-[17px] leading-[25px] text-osp-description">Руководитель Органа по сертификации персонала (менеджер по качеству)</p>
          <NuxtLink
            :to="ospLinks.employees.to"
            data-reveal="zoom-in"
            data-reveal-delay="long"
            class="mt-4 inline-flex min-h-[46px] items-center gap-[10px] rounded-[9px] bg-osp-blue px-[17px] text-sm font-semibold text-white hover:bg-osp-footer"
          >
            Все работники <span aria-hidden="true" class="osp-arrow" />
          </NuxtLink>
        </div>
      </EmployeeCard>
    </div>
  </section>
</template>
