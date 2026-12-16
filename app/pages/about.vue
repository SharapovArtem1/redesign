<script setup lang="ts">
const publicAsset = usePublicAsset()

useHead({ title: 'Об органе по сертификации персонала | ОСП ОСМ' })

const intro = useTemplateRef<HTMLElement>('intro')
const purpose = useTemplateRef<HTMLElement>('purpose')
const process = useTemplateRef<HTMLElement>('process')
const documents = useTemplateRef<HTMLElement>('documents')
useScrollReveal(intro, purpose, process, documents)

const contents = [
  { href: '#purpose', label: 'Для чего нужна сертификация' },
  { href: '#advantages', label: 'Преимущества сертификации персонала для организации' },
  { href: '#process', label: 'Как пройти сертификацию' },
  { href: '#documents', label: 'Перечень документов предоставляемых заявителем на сертификацию' },
  { href: '#management', label: 'Руководство' },
]
const purposes = [
  'оценка компетентности, эффективности, профессионального роста и результатов работы специалистов организаций с предоставлением обратной связи;',
  'подтверждение уровня знаний и навыков для обеспечения конкурентоспособности на российском и зарубежном рынках труда и занятости;',
  'получение информации для контроля за деятельностью работников организаций, оценки качества выполняемой ими работы, формирования системы мотивации, поощрения и стимулирования, а так же для принятия руководством организаций управленческих решений.',
]
const steps = [
  { icon: 'file-text', text: 'Подать заявку на проведение сертификации с комплектом документов' },
  { icon: 'check', text: 'Заключить договор на сертификацию персонала' },
  { icon: 'users', text: 'Пройти процедуру сертификации, сдать экзамен в экзаменационном центре органа по сертификации персонала' },
  { icon: 'shield-check', text: 'При положительном результате получить сертификат эксперта (эксперта-аудитора, специалиста)' },
]
const requiredDocuments = [
  'Копия документа, удостоверяющего личность',
  'Копии документов, подтверждающих образование и специальную подготовку (копии дипломов, свидетельств об окончании специальных курсов и обучения на курсах повышения квалификации в заявленной области сертификации)',
  'Копии документов, подтверждающих наличие опыта работы в заявленной области сертификации (копия трудовой книжки либо выписка из трудовой книжки, заверенные в установленном порядке, иное)',
  'Отзывы (стажировки) по результатам проведенных работ в заявленной области сертификации',
  'Характеристика заявителя с отражением личных качеств, профессионального опыта и навыков, подписанная руководителем организации, направляющей заявителя на сертификацию, или резюме заявителя, в случае, если заявителем является физическое лицо',
  'Реквизиты заявителя для заключения договора',
  'Согласие на обработку персональных данных',
]
</script>

<template>
  <main>
    <AboutBanner image="/osp-media/v1/about-banner.webp" />

    <section ref="intro" class="motion-intro osp-container grid gap-8 pt-[62px] pb-16 lg:grid-cols-[698fr_486fr] lg:gap-16 lg:pb-[112px]" aria-labelledby="about-intro-title">
      <div data-reveal="fade-up" data-reveal-delay="short">
        <p class="mb-[17px] text-[15px] font-semibold text-osp-blue">Об органе по сертификации персонала</p>
        <h2 id="about-intro-title" class="about-heading">Лучшее решение с многолетним опытом</h2>
        <span aria-hidden="true" class="about-line motion-marker" />
        <p class="mt-[17px] text-[17px] leading-[27px] text-osp-description">{{ accreditationSummary }}</p>
        <p class="mt-4 text-[17px] leading-[27px] text-osp-description">
          Область аккредитации охватывает деятельность по сертификации специалистов по стандартизации, оценке соответствия и системам менеджмента.
        </p>
      </div>
      <aside class="grid gap-[18px] self-start" data-reveal="fade-up" data-reveal-delay="short">
        <nav aria-label="Оглавление" class="overflow-hidden rounded-xl border border-osp-border text-sm font-semibold text-osp-blue">
          <CertificationRequestDownload />
          <a v-for="item in contents" :key="item.href" :href="item.href" class="toc-link border-t border-osp-border">
            <span aria-hidden="true" class="osp-arrow" /> {{ item.label }}
          </a>
        </nav>
        <AboutQuestionForm />
      </aside>
    </section>

    <section id="purpose" ref="purpose" class="osp-container scroll-mt-5 pb-[54px]" aria-labelledby="purpose-title">
      <div data-reveal="fade-up" data-reveal-delay="short">
        <h2 id="purpose-title" class="about-heading">Для чего нужна сертификация персонала?</h2>
        <span aria-hidden="true" class="about-line motion-marker" />
        <ul class="about-checklist mt-6">
          <li v-for="item in purposes" :key="item">{{ item }}</li>
        </ul>
      </div>
    </section>

    <CertificationAdvantages />

    <section id="process" ref="process" class="osp-container scroll-mt-5 py-14 lg:min-h-[780px] lg:pt-[62px]" aria-labelledby="process-title">
      <div data-reveal="fade-up" data-reveal-delay="short">
        <h2 id="process-title" class="about-heading text-center">Как пройти сертификацию?</h2>
        <span aria-hidden="true" class="about-line motion-marker mx-auto" />
      </div>
      <ol class="about-timeline mx-auto mt-10 grid max-w-[990px] gap-[22px]">
        <li v-for="(step, index) in steps" :key="step.text" class="about-step">
          <span class="step-number">{{ index + 1 }}</span>
          <div
class="step-card rounded-xl border border-osp-border bg-osp-light p-[19px] text-[15px] font-semibold leading-[23px]"
            data-reveal="fade-up" :style="{ '--motion-stagger-index': index + 1 }">
            <img :src="publicAsset(`/osp-home/icons/${step.icon}.svg`)" class="step-icon mb-[9px] size-6" width="24" height="24" alt="">
            <a v-if="index === 0" :href="publicAsset(certificationRequestUrl)" download="request.docx" class="hover:underline">{{ step.text }}</a>
            <template v-else>{{ step.text }}</template>
          </div>
        </li>
      </ol>
    </section>

    <section id="documents" ref="documents" class="osp-container scroll-mt-5 py-14 lg:pt-[62px] lg:pb-[54px]" aria-labelledby="documents-title">
      <div data-reveal="fade-up" data-reveal-delay="short">
        <h2 id="documents-title" class="about-heading mx-auto max-w-[1050px] text-center">Перечень документов, предоставляемых заявителем на сертификацию</h2>
        <span aria-hidden="true" class="about-line motion-marker mx-auto" />
        <div class="mt-6 rounded-xl border border-osp-border bg-osp-light p-5 md:px-[30px] md:py-[27px]">
          <ul class="about-checklist">
            <li v-for="item in requiredDocuments" :key="item">{{ item }}</li>
          </ul>
          <h3 class="mt-3 text-lg leading-6 font-bold">Примечание</h3>
          <p class="mt-3 text-sm leading-[23px] text-[#536b80]">
            Все ксерокопии либо заверяются печатью организации, в которой работает заявитель, либо личной подписью заявителя, либо могут быть заверены подписью сотрудника органа по сертификации персонала после сверки ксерокопий с оригиналами документов.
          </p>
        </div>
      </div>
    </section>

    <CertificationManagement />
  </main>
</template>

<style scoped>
.about-heading {
  font-size: clamp(1.55rem, 4vw, 2.125rem);
  font-weight: 700;
  letter-spacing: -0.012em;
  line-height: 1.18;
}

.about-line {
  display: block;
  width: 42px;
  height: 3px;
  margin-top: 11px;
  border-radius: 999px;
  background: var(--color-osp-accent);
}

.toc-link {
  display: flex;
  min-height: 41px;
  align-items: center;
  gap: 10px;
  padding: 9px 16px;
  line-height: 21px;
}

.toc-link:hover,
.toc-link:focus-visible {
  background: var(--color-osp-light);
}

.about-checklist {
  display: grid;
  gap: 12px;
  color: var(--color-osp-description);
  font-size: 15px;
  line-height: 23px;
}

.about-checklist li {
  position: relative;
  padding-inline-start: 31px;
}

.about-checklist li::before {
  position: absolute;
  inset-block-start: 4px;
  inset-inline-start: 5px;
  width: 7px;
  height: 12px;
  rotate: 45deg;
  border: solid var(--color-osp-accent);
  border-width: 0 1px 1px 0;
  content: '';
}

.about-timeline {
  position: relative;
}

.about-timeline::before {
  position: absolute;
  inset-block: 55px;
  inset-inline-start: 16px;
  width: 1px;
  background: var(--color-osp-accent);
  content: '';
}

.about-step {
  position: relative;
  display: grid;
  align-items: center;
  grid-template-columns: 34px minmax(0, 1fr);
  gap: 12px;
}

.step-number {
  z-index: 1;
  display: grid;
  width: 34px;
  height: 34px;
  place-items: center;
  border-radius: 50%;
  background: var(--color-osp-blue);
  color: white;
  font-size: 13px;
  font-weight: 700;
}

.step-icon {
  filter: invert(19%) sepia(75%) saturate(1737%) hue-rotate(160deg) brightness(87%);
}

@media (min-width: 64rem) {
  .about-timeline::before {
    inset-inline-start: 50%;
  }

  .about-step {
    grid-template-columns: minmax(0, 1fr) 34px minmax(0, 1fr);
    gap: 38px;
  }

  .step-number {
    grid-column: 2;
    grid-row: 1;
  }

  .step-card {
    position: relative;
    grid-column: 3;
    grid-row: 1;
  }

  .about-step:nth-child(odd) .step-card {
    grid-column: 1;
  }

  .step-card::before {
    position: absolute;
    top: 50%;
    right: 100%;
    width: 33px;
    height: 1px;
    margin-right: 4px;
    background: var(--color-osp-accent);
    content: '';
  }

  .about-step:nth-child(odd) .step-card::before {
    right: auto;
    left: 100%;
    margin-left: 4px;
  }
}
</style>
