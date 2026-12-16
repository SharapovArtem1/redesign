<script setup lang="ts">
const publicAsset = usePublicAsset()

defineProps<{ name: string, management?: boolean }>()

const contactsId = useId()
const trigger = useTemplateRef<HTMLButtonElement>('trigger')
const expanded = ref(false)

function enterCard(event: PointerEvent) {
  if (event.pointerType === 'mouse') expanded.value = true
}

function leaveCard(event: PointerEvent) {
  if (event.pointerType === 'mouse' && !(event.currentTarget as HTMLElement).matches(':focus-within')) {
    expanded.value = false
  }
}

function onFocusOut(event: FocusEvent) {
  if (event.relatedTarget instanceof Node && (event.currentTarget as HTMLElement).contains(event.relatedTarget)) return
  expanded.value = false
}

function closeContacts() {
  if (!expanded.value) return
  expanded.value = false
  trigger.value?.focus({ preventScroll: true })
}
</script>

<template>
  <component
    :is="management ? 'div' : 'li'"
    class="employee-card"
    @pointerenter="!management && enterCard($event)"
    @pointerleave="!management && leaveCard($event)"
  >
    <div
      class="portrait"
      :class="management ? 'size-44 shrink-0 sm:size-56 lg:size-[347px]' : 'mx-auto size-[184px]'"
      @pointerenter="management && enterCard($event)"
      @pointerleave="management && leaveCard($event)"
      @focusout="onFocusOut"
      @keydown.esc="closeContacts"
    >
      <button
        ref="trigger"
        type="button"
        class="portrait-trigger"
        :aria-label="`Контакты института — ${name}`"
        :aria-expanded="expanded"
        :aria-controls="contactsId"
        @click="expanded = !expanded"
      >
        <img :src="publicAsset('/osp-media/v1/management.webp')" width="347" height="347" alt="" loading="lazy">
        <span class="touch-hint" aria-hidden="true">{{ expanded ? '×' : '•••' }}</span>
      </button>
      <div :id="contactsId" class="contacts" :inert="!expanded">
        <a :href="ospContacts.telegram" aria-label="Институт в Telegram" title="Telegram института">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M21.7 3.8 18.5 20c-.2 1.1-.9 1.3-1.8.7l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.2 9.4-8.5c.4-.4-.1-.6-.6-.3L5.9 13.2 1 11.7c-1-.3-1-1 .3-1.5l19-7.3c.9-.3 1.7.2 1.4.9Z" />
          </svg>
        </a>
        <a :href="ospContacts.vk" aria-label="Институт во ВКонтакте" title="ВКонтакте института">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M1 5h4c.3 5.2 2.5 8.3 4.5 8.8V5h3.8v5c2.1-.2 4.3-2.6 5-5h3.9c-.6 3.1-3 5.6-4.8 6.7 1.8.9 4.6 3.1 5.6 7.3h-4.2c-.8-2.6-2.9-4.8-5.5-5.1V19C5.7 19 1.5 13.9 1 5Z" />
          </svg>
        </a>
        <a :href="`mailto:${ospContacts.email}`" :aria-label="`Написать на ${ospContacts.email}`" :title="ospContacts.email">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true">
            <rect x="2" y="5" width="20" height="14" rx="2" />
            <path d="m3 6 9 7 9-7" />
          </svg>
        </a>
      </div>
    </div>
    <slot />
  </component>
</template>

<style scoped>
.portrait {
  position: relative;
  border-radius: 50%;
}

.portrait-trigger {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: inherit;
  overflow: hidden;
  cursor: pointer;
}

.portrait-trigger img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.portrait-trigger::after {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--color-osp-ink);
  opacity: 0;
  content: '';
}

.portrait-trigger[aria-expanded='true']::after {
  opacity: .7;
}

.touch-hint {
  display: none;
}

@media (hover: none) and (pointer: coarse) {
  .touch-hint {
    position: absolute;
    z-index: 1;
    right: 7%;
    bottom: 7%;
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: white;
    color: var(--color-osp-blue);
    box-shadow: 0 3px 12px rgb(3 30 69 / 20%);
    font-size: 18px;
  }
}

.contacts {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  pointer-events: none;
}

.contacts a {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  color: var(--color-osp-blue);
  background: white;
  opacity: 0;
}

.contacts:not([inert]) a {
  pointer-events: auto;
  opacity: 1;
}

.contacts svg {
  width: 21px;
  height: 21px;
}

.contacts a:is(:hover, :focus-visible) {
  background: var(--color-osp-accent);
  color: white;
  outline: 2px solid white;
  outline-offset: 2px;
}

@media (prefers-reduced-motion: no-preference) {
  li.employee-card {
    transition: box-shadow var(--motion-duration-hover) var(--motion-ease-ui),
      border-color var(--motion-duration-hover) var(--motion-ease-ui);
  }

  li.employee-card:is(:hover, :focus-within) {
    box-shadow: 0 12px 30px rgb(3 30 69 / 10%);
    border-color: #b7d9e3;
  }

  .portrait-trigger img, .portrait-trigger::after {
    transition: scale var(--motion-duration-hover) var(--motion-ease-ui),
      opacity var(--motion-duration-hover) var(--motion-ease-ui);
  }

  .portrait-trigger[aria-expanded='true'] img {
    scale: 1.15;
  }

  .contacts a {
    translate: 0 18px;
    transition: opacity var(--motion-duration-action), translate var(--motion-duration-action) var(--motion-ease-enter),
      background-color var(--motion-duration-ui), color var(--motion-duration-ui);
  }

  .contacts:not([inert]) a {
    translate: 0 0;
    transition-delay: var(--delay, 0ms), var(--delay, 0ms), 0ms, 0ms;
  }

  .contacts a:nth-child(2) {
    --delay: var(--motion-social-step);
  }

  .contacts a:nth-child(3) {
    --delay: calc(2 * var(--motion-social-step));
  }
}
</style>
