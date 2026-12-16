<script setup lang="ts">
type NavigationItem = {
  label: string
  to?: string
  links?: { label: string, to: string }[]
  registry?: boolean
}

const navigation: NavigationItem[] = [
  ospLinks.home,
  { label: 'О нас', links: [ospLinks.about, ospLinks.activity, ospLinks.employees] },
  ospLinks.applicants,
  ospLinks.cost,
  {
    label: 'Реестры',
    registry: true,
    links: [
      { label: 'Эксперты по стандартизации', to: ospLinks.standardization.to },
      { label: 'Эксперты по подтверждению соответствия продукции', to: ospLinks.conformity.to },
    ],
  },
  ospLinks.contact,
]

const route = useRoute()
const openMenu = ref<string | null>(null)
const navigationElement = useTemplateRef<HTMLElement>('primary-navigation')
const menuTop = ref(137)
let menuTrigger: HTMLButtonElement | null = null

function showMenu(event: MouseEvent, id: string) {
  const button = event.currentTarget
  const dialog = document.getElementById(id)
  if (!(button instanceof HTMLButtonElement) || !(dialog instanceof HTMLDialogElement)) return

  menuTrigger = button
  const bottom = navigationElement.value?.getBoundingClientRect().bottom
  if (bottom !== undefined) {
    menuTop.value = Math.max(12, Math.min(Math.round(bottom) - 3, window.innerHeight - 280))
  }
  dialog.showModal()
  openMenu.value = id
}

function closeMenu(event: Event) {
  const dialog = event.currentTarget
  if (dialog instanceof HTMLDialogElement) dialog.close()
}

function closeMenuFromItem(event: Event) {
  if (event.currentTarget instanceof HTMLElement) {
    event.currentTarget.closest('dialog')?.close()
  }
}

function onMenuClose() {
  openMenu.value = null
  menuTrigger?.focus({ preventScroll: true })
}
</script>

<template>
  <header id="top" class="site-header relative z-10 bg-white text-osp-blue">
    <div class="mx-auto flex min-h-21 max-w-312 flex-wrap items-center justify-between gap-x-8 gap-y-3 px-4 py-3 xl:pr-11 xl:pl-0">
      <OspLogo />

      <address class="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs leading-[18px] font-medium not-italic xl:gap-x-12">
        <a :href="ospMapUrl" class="inline-flex items-center gap-3 font-medium hover:underline">
          <span aria-hidden="true" class="site-header-pin" />
          {{ ospContacts.address }}
        </a>
        <a :href="ospContacts.phoneHref" class="font-semibold whitespace-nowrap hover:underline xl:mr-2">
          {{ ospContacts.phone }}
        </a>
        <a :href="`mailto:${ospContacts.email}`" class="font-semibold hover:underline">{{ ospContacts.email }}</a>
        <span class="inline-flex gap-5 font-semibold xl:gap-[27px]">
          <a :href="ospContacts.telegram" aria-label="Telegram" class="hover:underline">TG</a>
          <a :href="ospContacts.vk" aria-label="ВКонтакте" class="hover:underline">ВК</a>
        </span>
      </address>
    </div>

    <nav
      ref="primary-navigation"
      aria-label="Основная навигация"
      class="border-y border-osp-border"
    >
      <ul class="mx-auto flex min-h-13.5 max-w-312 flex-wrap items-stretch justify-between gap-x-4 px-4 text-xs sm:text-sm xl:px-0">
        <li v-for="item in navigation" :key="item.label" class="relative flex items-stretch">
          <NuxtLink
            v-if="item.to"
            :to="item.to"
            class="nav-trigger inline-flex min-h-10 items-center font-medium"
            exact-active-class="!font-bold"
          >
            {{ item.label }}
          </NuxtLink>
          <template v-else>
            <button
              type="button"
              class="nav-trigger inline-flex min-h-10 cursor-pointer items-center gap-2 font-medium"
              :class="{ '!font-bold': item.links?.some(link => link.to === route.path) }"
              :aria-expanded="openMenu === (item.registry ? 'registry-menu' : 'about-menu')"
              :aria-controls="item.registry ? 'registry-menu' : 'about-menu'"
              aria-haspopup="dialog"
              @click="showMenu($event, item.registry ? 'registry-menu' : 'about-menu')"
            >
              {{ item.label }}
              <span aria-hidden="true" class="menu-chevron size-1.5 shrink-0 rotate-45 border-r border-b" />
            </button>
            <dialog
              :id="item.registry ? 'registry-menu' : 'about-menu'"
              :aria-labelledby="item.registry ? 'registry-menu-title' : 'about-menu-title'"
              class="header-menu"
              :class="{ 'about-menu': !item.registry }"
              :style="{ '--header-menu-top': menuTop + 'px' }"
              @click.self="closeMenu"
              @close="onMenuClose"
            >
              <div class="header-menu-content">
                <div class="header-menu-heading">
                  <h2 :id="item.registry ? 'registry-menu-title' : 'about-menu-title'">{{ item.label }}</h2>
                  <button type="button" aria-label="Закрыть меню" autofocus @click="closeMenuFromItem">×</button>
                </div>
                <NuxtLink
                  v-for="link in item.links"
                  :key="link.to"
                  :to="link.to"
                  @click="closeMenuFromItem"
                >
                  <span>{{ link.label }}</span>
                  <span aria-hidden="true" class="osp-arrow shrink-0" />
                </NuxtLink>
              </div>
            </dialog>
          </template>
        </li>
      </ul>
    </nav>
  </header>
</template>

<style scoped>
.header-menu {
  position: fixed;
  inset: var(--header-menu-top) max(16px, calc((100% - 1248px) / 2)) auto auto;
  width: min(426px, calc(100% - 32px));
  max-height: calc(100dvh - var(--header-menu-top) - 16px);
  margin: 0;
  border: 1px solid var(--color-osp-border);
  border-radius: 12px;
  background: white;
  padding: 21px 20px 21px 22px;
  color: var(--color-osp-ink);
  box-shadow: 0 9px 24px rgb(3 30 69 / 22%);
}

.about-menu {
  inset-inline: max(16px, calc((100% - 1030px) / 2)) auto;
  width: min(413px, calc(100% - 32px));
}

.header-menu::backdrop {
  background: rgb(0 20 59 / 5%);
}

.header-menu-content {
  display: grid;
  gap: 12px;
}

.header-menu-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.header-menu-heading h2 {
  font-size: 22px;
  font-weight: 700;
  line-height: 27px;
}

.header-menu-heading button {
  display: grid;
  width: 23px;
  height: 23px;
  place-items: center;
  cursor: pointer;
  color: var(--color-osp-blue);
  font-size: 22px;
  line-height: 1;
}

.header-menu a {
  display: flex;
  min-height: 41px;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  border-radius: 8px;
  background: var(--color-osp-light);
  padding: 10px 7px 10px 11px;
  color: var(--color-osp-blue);
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
}

.header-menu a:is(:hover, :focus-visible) {
  background: #dff3f6;
}

.nav-trigger {
  position: relative;
}

.nav-trigger::after {
  position: absolute;
  inset: auto 0 0;
  height: 2px;
  background: var(--color-osp-accent);
  content: '';
  scale: 0 1;
}

.nav-trigger:is(:hover, :focus-visible, [aria-expanded='true'])::after {
  scale: 1;
}

@media (prefers-reduced-motion: no-preference) {
  .nav-trigger::after {
    transition: scale var(--motion-duration-action) var(--motion-ease-enter);
  }

  .header-menu a {
    transition: background-color var(--motion-duration-action) var(--motion-ease-ui);
  }
}

@media (prefers-reduced-motion: no-preference) {
  .header-menu[open] {
    --motion-reveal-distance: 6px;
    animation: osp-fade-in-up var(--motion-duration-ui) var(--motion-ease-ui) both;
  }
}

.site-header-pin {
  position: relative;
  width: 10px;
  height: 10px;
  flex-shrink: 0;
  border: 1px solid currentColor;
  border-radius: 50% 50% 50% 0;
  transform: translateY(-2px) rotate(-45deg);
}

.site-header-pin::after {
  position: absolute;
  inset: 2px;
  border: 1px solid currentColor;
  border-radius: 50%;
  content: '';
}

button[aria-expanded='true'] .menu-chevron {
  rotate: 180deg;
}

@media (prefers-reduced-motion: no-preference) {
  .menu-chevron {
    transition: rotate var(--motion-duration-ui) var(--motion-ease-ui);
  }
}

@media (width < 40rem) {
  nav > ul {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    column-gap: 8px;
  }

  nav > ul > li {
    min-width: 0;
  }
}
</style>
