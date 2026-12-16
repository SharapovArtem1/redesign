<script setup lang="ts">
defineProps<{ id: string, title: string, tinted?: boolean }>()

const section = useTemplateRef<HTMLElement>('section')
useScrollReveal(section)
</script>

<template>
  <section
    :id="id"
    ref="section"
    :aria-labelledby="`${id}-title`"
    class="scroll-mt-5 py-[42px]"
    :class="{ 'bg-[#f6f8f9]': tinted, 'lg:min-h-[1050px]': id === 'rights' }"
  >
    <div data-reveal="fade-up" data-reveal-delay="short" class="osp-container">
      <AboutSectionHeading :id="`${id}-title`" class="mx-auto max-w-[1150px]" centered>{{ title }}</AboutSectionHeading>
      <div
class="mt-6 grid gap-3 rounded-xl border border-osp-border bg-white px-5 py-[22px] text-base text-osp-description sm:px-[26px]"
        :class="id === 'exam' ? 'lg:gap-[13px] leading-[26px]' : 'leading-[25px]'">
        <slot />
      </div>
    </div>
  </section>
</template>
