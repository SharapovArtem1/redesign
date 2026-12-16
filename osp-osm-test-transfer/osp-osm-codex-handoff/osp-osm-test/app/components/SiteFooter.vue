<script setup lang="ts">
const quickLinks = Object.values(ospLinks)
const footerReveal = useTemplateRef<HTMLElement>('footerReveal')
useScrollReveal(footerReveal)
</script>

<template>
  <footer id="contacts" ref="footerReveal" class="mt-auto overflow-clip bg-osp-footer text-white">
    <div data-reveal="fade-up" data-reveal-delay="short" class="osp-container grid gap-8 pt-10 pb-8 md:grid-cols-2 lg:min-h-[392px] lg:grid-cols-[398fr_336fr_434fr] lg:gap-10 lg:pt-12">
      <div>
        <div class="h-[54px]">
          <OspLogo class="origin-top-left scale-[.87] brightness-0 invert" />
        </div>
        <p class="mt-3 max-w-[373px] text-[13px] leading-5">{{ accreditationSummary }}</p>
      </div>

      <div>
        <h2 class="mb-[9px] text-xl leading-6 font-bold tracking-[-0.012em]">Связаться с нами</h2>
        <address class="space-y-[10px] text-sm leading-[22px] not-italic">
          <p class="max-w-[315px]">117418, {{ ospContacts.address }}</p>
          <a :href="`mailto:${ospContacts.email}`" class="block font-semibold hover:underline">{{ ospContacts.email }}</a>
          <a :href="ospContacts.phoneHref" class="block font-semibold hover:underline">{{ ospContacts.phone }}</a>
          <p class="flex flex-wrap gap-x-[42px] gap-y-2 pt-0.5 text-[13px] font-semibold">
            <a :href="ospContacts.telegram" class="hover:underline">Telegram</a>
            <a :href="ospContacts.vk" class="hover:underline">ВКонтакте</a>
          </p>
        </address>
      </div>

      <nav aria-label="Быстрые ссылки">
        <h2 class="mb-[9px] text-xl leading-6 font-bold tracking-[-0.012em]">Быстрые ссылки</h2>
        <ul class="max-w-[368px] space-y-2 text-[13px] leading-5 font-medium">
          <li v-for="link in quickLinks" :key="link.to">
            <NuxtLink :to="link.to" class="hover:underline">{{ link.label }}</NuxtLink>
          </li>
        </ul>
      </nav>
    </div>

    <div class="bg-osp-blue">
      <div data-reveal="fade-up" data-reveal-delay="short" class="osp-container flex min-h-[60px] flex-wrap items-center justify-between gap-3 py-4 text-xs leading-relaxed lg:pr-[30px]">
        <p>© <a href="https://www.gostinfo.ru/" class="hover:underline">ФГБУ «Институт стандартизации»</a>. Все права защищены.</p>
        <a href="#top" class="inline-flex items-center gap-3 font-medium hover:underline">
          Наверх <span aria-hidden="true" class="mt-1 size-1.5 rotate-45 border-t border-l" />
        </a>
      </div>
    </div>
  </footer>
</template>
