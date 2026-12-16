<script setup lang="ts">
const publicAsset = usePublicAsset()

const advantagesReveal = useTemplateRef<HTMLElement>('advantagesReveal')
useScrollReveal(advantagesReveal)

const cardHeights = [
  ['lg:min-h-[175px]', 'lg:min-h-[152px]', 'lg:min-h-[129px]'],
  ['lg:min-h-[106px]', 'lg:min-h-[129px]', 'lg:min-h-[129px]'],
]

const advantageColumns = [
  [
    { icon: 'shield-check', text: 'Осуществление оценки компетентности специалистов третьей независимой стороной предъявляемым требованиям' },
    { icon: 'file-text', text: 'Проверка знаний, деловых и профессиональных навыков, опыта специалистов' },
    { icon: 'trending-up', text: 'Создание программы развития персонала' },
  ],
  [
    { icon: 'check', text: 'Мотивация персонала' },
    { icon: 'users', text: 'Совершенствование корпоративной культуры' },
    { icon: 'users', text: 'Возможность создания кадрового резерва и ротации кадров' },
  ],
]
</script>

<template>
  <section id="advantages" ref="advantagesReveal" aria-labelledby="advantages-title" class="bg-osp-light py-10 lg:min-h-[702px] lg:pt-16 lg:pb-[60px]">
    <div data-reveal="fade-up" data-reveal-delay="short" class="osp-container">
      <h2 id="advantages-title" class="text-center text-[clamp(1.55rem,4vw,2.125rem)] leading-[1.18] font-bold tracking-[-0.012em]">
        Преимущества сертификации персонала для организации
      </h2>
      <span aria-hidden="true" class="mx-auto mt-[11px] block h-[3px] w-[42px] rounded-full bg-osp-accent motion-marker" />

      <div class="mt-[30px] grid items-center gap-5 md:grid-cols-2 lg:grid-cols-[379fr_424fr_379fr] lg:gap-[33px]">
        <ul
          v-for="(column, columnIndex) in advantageColumns"
          :key="columnIndex"
          class="grid gap-[17px]"
          :class="columnIndex === 0 ? 'lg:col-start-1' : 'lg:col-start-3'"
        >
          <li
            v-for="(advantage, index) in column"
            :key="advantage.text"
            class="advantage-card rounded-xl border border-osp-border bg-white p-4 text-base leading-[23px] font-semibold lg:p-[17px] lg:px-[18px]"
            data-reveal="zoom-in"
            :style="{
              '--advantage-order': columnIndex * column.length + index + 1,
              '--advantage-diagonal': columnIndex + index + 1,
            }"
            :class="cardHeights[columnIndex]?.[index]"
          >
            <span aria-hidden="true" class="mb-[9px] grid size-[38px] place-items-center rounded-lg bg-osp-light">
              <img :src="publicAsset(`/osp-home/icons/${advantage.icon}.svg`)" width="17" height="17" alt="" class="advantage-icon">
            </span>
            {{ advantage.text }}
          </li>
        </ul>

        <img
          :src="publicAsset('/osp-media/v1/advantages.webp')"
          data-reveal="fade-up"
          data-reveal-delay="long"
          width="800" height="800"
          alt=""
          loading="lazy"
          class="aspect-[424/386] w-full rounded-[16px] object-cover object-[center_43%] md:col-span-2 md:mx-auto md:max-w-[424px] lg:col-span-1 lg:col-start-2 lg:row-start-1"
        >
      </div>
    </div>
  </section>
</template>

<style scoped>
.advantage-card {
  --motion-stagger-index: var(--advantage-order);
}

@media (width < 64rem) {
  .advantage-card {
    --motion-stagger-step: var(--motion-stagger-step-narrow);
  }
}

@media (width >= 64rem) {
  .advantage-card {
    --motion-stagger-index: var(--advantage-diagonal);
  }
}

.advantage-icon {
  filter: invert(19%) sepia(75%) saturate(1737%) hue-rotate(160deg) brightness(87%);
}
</style>
