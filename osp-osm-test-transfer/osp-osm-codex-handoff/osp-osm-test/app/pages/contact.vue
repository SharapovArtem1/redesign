<script setup lang="ts">
const publicAsset = usePublicAsset()

useHead({ title: 'Контакты | ОСП ОСМ' })

const section = useTemplateRef<HTMLElement>('section')
const map = useTemplateRef<HTMLElement>('map')
useScrollReveal(section, map)

const mapWidgetUrl = 'https://yandex.ru/map-widget/v1/?source=constructor&um=constructor%3A3200e97b2bc0c6330947bedc85b959bd1de553d5d364601140fe613cf861548f'
const streetAddress = '117418, г. Москва, проспект Нахимовский, д. 31, корп. 2'
const contacts = [
  { icon: 'phone', label: 'Телефоны для связи', text: ospContacts.phone, href: ospContacts.phoneHref },
  { icon: 'mail', label: 'E-mail для связи', text: ospContacts.email, href: `mailto:${ospContacts.email}` },
  { icon: 'pin', label: 'Адрес', text: streetAddress, href: ospMapUrl },
]
</script>

<template>
  <main>
    <AboutBanner image="/osp-media/v1/contact.webp" title="Контакты" />

    <div class="osp-container contact-content">
      <section ref="section" class="motion-intro" aria-labelledby="contact-title">
        <div data-reveal="fade-up" data-reveal-delay="short">
          <AboutSectionHeading id="contact-title" centered>Контакты</AboutSectionHeading>
        </div>

        <ul class="contact-grid">
          <li
            v-for="(contact, index) in contacts"
            :key="contact.label"
            data-reveal="fade-up"
            data-reveal-delay="short"
            :style="{ '--motion-stagger-index': index }"
            class="contact-card"
          >
            <img :src="publicAsset(`/osp-contact/${contact.icon}.png`)" class="contact-icon" alt="" width="24" height="24">
            <h3 class="text-sm leading-5 font-semibold">{{ contact.label }}</h3>
            <a :href="contact.href" class="contact-link text-base leading-6 font-semibold text-osp-blue hover:underline">
              {{ contact.text }}
            </a>
          </li>
        </ul>
      </section>

      <div ref="map" class="contact-map motion-intro">
        <iframe
          :src="mapWidgetUrl"
          :title="`Яндекс Карты — ${ospContacts.address}`"
          loading="lazy"
          allowfullscreen
          :style="{ backgroundImage: `url('${publicAsset('/osp-media/v1/map.webp')}')` }"
          width="1248"
          height="352"
          data-reveal="slide-up"
          data-reveal-delay="map"
        />
      </div>
    </div>
  </main>
</template>

<style scoped>
.contact-content {
  padding-block: 48px;
}

.contact-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 24px;
  margin-block-start: 26px;
}

.contact-card {
  min-height: 152px;
  padding: 20px;
  border: 1px solid var(--color-osp-border);
  border-radius: 12px;
  background: var(--color-osp-light);
}

.contact-icon {
  display: block;
  margin-block-end: 9px;
}

.contact-link {
  display: inline-block;
  margin-block-start: 8px;
  overflow-wrap: anywhere;
}

.contact-map {
  margin-block-start: 26px;
}

.contact-map iframe {
  display: block;
  width: 100%;
  height: clamp(300px, 42vw, 352px);
  border: 0;
  border-radius: 12px;
  background: var(--color-osp-light) center / cover;
}

@media (min-width: 48rem) {
  .contact-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (min-width: 64rem) {
  .contact-content {
    padding-block: 60px;
  }
}
</style>
