<script setup lang="ts">
const publicAsset = usePublicAsset()

function heroSrcset(image: string, widths: number[], variant = '') {
  return widths.map(width => `${publicAsset(`/osp-media/v1/${image}${variant}-${width}.webp`)} ${width}w`).join(', ')
}

const slides = [
  {
    title: 'Создайте программу развития персонала',
    image: 'personnel-development',
  },
  {
    title: 'Совершенствуйте корпоративную культуру',
    image: 'corporate-culture',
  },
]

const current = ref(0)
const appearance = ref(0)
const secondImageRequested = ref(false)
const secondImageReady = ref(false)
function prepareNextSlide() {
  secondImageRequested.value = true
}

function changeSlide(step: number) {
  prepareNextSlide()
  current.value = (current.value + step + slides.length) % slides.length
  appearance.value += 1
}

function activateArrow(event: MouseEvent, step: number) {
  if (event.currentTarget instanceof HTMLButtonElement) {
    event.currentTarget.focus({ preventScroll: true })
  }
  changeSlide(step)
}
</script>

<template>
  <section
    aria-label="Сертификация персонала"
    aria-roledescription="карусель"
    class="hero relative isolate grid overflow-x-clip items-end bg-osp-ink md:min-h-[640px] md:px-20 md:pt-20 md:pb-14 lg:min-h-[773px] lg:pb-[47px]"
  >
    <div class="hero-visual relative isolate aspect-[8/5] md:absolute md:inset-0 md:-z-10 md:aspect-auto">
      <template v-for="(item, index) in slides" :key="item.image">
        <picture
          v-if="index === 0 || secondImageRequested"
          :data-visible="index === current && (index === 0 || secondImageReady)"
          class="absolute inset-0 -z-20"
          :class="{ 'hero-photo-overlay': index > 0 }"
        >
          <source
            media="(width < 48rem)"
            :srcset="heroSrcset(item.image, [720, 1080], '-mobile')"
            sizes="100vw"
            type="image/webp"
          >
          <img
            :src="publicAsset(`/osp-media/v1/${item.image}-1440.webp`)"
            :srcset="heroSrcset(item.image, [1440, 1920])"
            sizes="100vw"
            :fetchpriority="index === 0 ? 'high' : 'auto'"
            alt=""
            width="1920"
            height="1080"
            class="hero-photo size-full object-cover object-top md:object-center lg:object-top"
            @load="index === 1 && (secondImageReady = true)"
          >
        </picture>
      </template>
      <div aria-hidden="true" class="absolute inset-0 -z-10 hero-shade" />
    </div>

    <div class="mx-auto w-full max-w-[918px] bg-[#123950] px-5 pt-6 pb-8 text-center text-white sm:px-8 md:rounded-3xl md:border md:border-white/18 md:bg-[#123950]/65 md:py-8 md:backdrop-blur-[7px] lg:px-14 lg:py-[46px]">
      <span aria-hidden="true" class="mx-auto mb-4 block h-[3px] w-[45px] rounded-full bg-osp-pale-accent lg:mb-7" />
      <h1 class="relative -top-0.5 mx-auto grid max-w-[810px] grid-cols-1 text-[clamp(1.7rem,5vw,3.625rem)] leading-[1.19] font-bold tracking-[-0.012em] wrap-anywhere text-balance max-[359px]:text-[22px]">
        <span
          v-for="(item, index) in slides"
          :key="index === current ? `${index}-${appearance}` : index"
          :aria-hidden="index !== current"
          class="hero-title"
        >{{ item.title }}</span>
      </h1>
      <p class="sr-only" role="status">{{ slides[current]?.title }}</p>
      <div :key="appearance" class="mx-auto mt-5 grid w-full max-w-[320px] gap-3 md:mt-6 md:flex md:max-w-none md:flex-wrap md:justify-center">
        <NuxtLink
          :to="ospLinks.applicants.to"
          class="hero-action hero-action-from-left inline-flex min-h-13 items-center justify-center gap-[10px] rounded-[9px] bg-white px-4 text-sm lg:min-w-[254px] font-semibold text-osp-blue hover:bg-osp-light motion-safe:transition-colors"
        >
          Заявка на сертификацию <span aria-hidden="true" class="osp-arrow" />
        </NuxtLink>
        <NuxtLink
          :to="ospLinks.contact.to"
          class="hero-action hero-action-from-right inline-flex min-h-13 items-center justify-center rounded-[9px] border border-white/65 px-4 text-sm lg:min-w-[167px] font-semibold hover:bg-white/15 motion-safe:transition-colors"
        >
          Связаться с нами
        </NuxtLink>
      </div>
    </div>

    <button
      type="button"
      aria-label="Предыдущий слайд"
      class="hero-arrow absolute left-4 lg:left-[46px]"
      @pointerenter="prepareNextSlide"
      @focus="prepareNextSlide"
      @click="activateArrow($event, -1)"
      @keydown.left.prevent="changeSlide(-1)"
      @keydown.right.prevent="changeSlide(1)"
    >
      <span aria-hidden="true" class="ml-1 size-2 rotate-45 border-b border-l" />
    </button>
    <button
      type="button"
      aria-label="Следующий слайд"
      class="hero-arrow absolute right-4 lg:right-[46px]"
      @pointerenter="prepareNextSlide"
      @focus="prepareNextSlide"
      @click="activateArrow($event, 1)"
      @keydown.left.prevent="changeSlide(-1)"
      @keydown.right.prevent="changeSlide(1)"
    >
      <span aria-hidden="true" class="mr-1 size-2 rotate-45 border-t border-r" />
    </button>
  </section>
</template>

<style scoped>
.hero-shade {
  background: linear-gradient(180deg, rgb(9 26 38 / 31%), rgb(13 32 45 / 35%) 44%, rgb(3 28 58 / 55%));
}

.hero::after {
  position: absolute;
  inset: auto 0 0;
  height: 12px;
  pointer-events: none;
  background:
    repeating-linear-gradient(90deg, white 0 2px, transparent 2px 60px) bottom / 100% 12px no-repeat,
    repeating-linear-gradient(90deg, white 0 2px, transparent 2px 12px) bottom / 100% 6px no-repeat;
  content: '';
}

.hero-arrow {
  top: calc(62.5vw - 56px);
  display: grid;
  width: 44px;
  height: 44px;
  place-items: center;
  cursor: pointer;
  border: 1px solid rgb(255 255 255 / 45%);
  border-radius: 50%;
  color: white;
  background: rgb(3 30 69 / 48%);
  opacity: 0.85;
}

.hero-photo-overlay {
  opacity: 0;
}

.hero-photo-overlay[data-visible='true'] {
  opacity: 1;
}

.hero-title {
  grid-area: 1 / 1;
}

.hero-title[aria-hidden='true'] {
  visibility: hidden;
}

.hero-action-from-left {
  --motion-start-x: -100%;
}

.hero-action-from-right {
  --motion-start-x: 100%;
}

.hero-arrow:hover,
.hero-arrow:focus-visible {
  opacity: 1;
}

@media (prefers-reduced-motion: no-preference) {
  .hero-photo-overlay {
    transition: opacity var(--motion-duration-crossfade) var(--motion-ease-crossfade);
  }

  .hero-arrow {
    transition: opacity var(--motion-duration-control) var(--motion-ease-ui);
  }
}

@media (scripting: enabled) and (prefers-reduced-motion: no-preference) {
  .hero-title[aria-hidden='false'] {
    animation: osp-zoom-in var(--motion-duration-enter) var(--motion-ease-enter) both;
  }

  .hero-action {
    animation: osp-slide-in var(--motion-duration-enter) var(--motion-ease-enter) both;
  }

  .hero-action:focus-visible {
    animation: none;
  }
}

@media (width < 48rem) {
  .hero-shade {
    background: linear-gradient(180deg, transparent 62%, rgb(3 28 58 / 45%));
  }
}

@media (min-width: 48rem) {
  .hero-arrow {
    width: 50px;
    height: 50px;
    top: 60%;
    transform: translateY(-50%);
  }
}
</style>
