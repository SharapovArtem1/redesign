<script setup lang="ts">
import * as content from '~/utils/applicantContent'

const publicAsset = usePublicAsset()

useHead({ title: 'Заявителям | ОСП ОСМ' })

const intro = useTemplateRef<HTMLElement>('intro')
const procedure = useTemplateRef<HTMLElement>('procedure')
useScrollReveal(intro, procedure)

const contents = [
  { id: 'procedure', title: 'Процедура сертификации' },
  { id: 'exam', title: 'Формы и порядок проведения экзамена' },
  { id: 'decision', title: 'Принятие решений по сертификации' },
  { id: 'rights', title: 'Права и обязанности заявителей' },
  { id: 'appeals', title: 'Рассмотрение жалоб и апелляций' },
  { id: 'application', title: 'Подача и регистрация заявки на сертификацию' },
  { id: 'rejection', title: 'Отклонение заявки' },
  { id: 'certified', title: 'Требования, предъявляемые к сертифицированным лицам' },
]

const forms = { complaint: 'Бланк формы жалобы', appeal: 'Бланк формы апелляции' }
const formsDialog = useTemplateRef<HTMLDialogElement>('formsDialog')
let dialogTrigger: HTMLElement | null = null

function openForm(event: MouseEvent) {
  if (event.currentTarget instanceof HTMLElement) dialogTrigger = event.currentTarget
  formsDialog.value?.showModal()
}

function restoreFocus() {
  dialogTrigger?.focus({ preventScroll: true })
}
</script>

<template>
  <main>
    <AboutBanner image="/osp-media/v1/applicants.webp" title="Заявителям" />

    <section ref="intro" class="motion-intro osp-container grid gap-8 pt-[60px] pb-[56px] lg:grid-cols-[698fr_490fr] lg:gap-[60px]" aria-labelledby="requirements-title">
      <div data-reveal="fade-up" data-reveal-delay="short">
        <AboutSectionHeading id="requirements-title">Общие требования к заявителю</AboutSectionHeading>
        <p class="mt-4 mb-[14px] text-base leading-[25px] text-osp-description">
          В зависимости от вида объекта сертификации (сертифицируемого персонала) заявитель должен соответствовать требованиям
        </p>
        <ApplicantChecklist :items="content.requirements" />
      </div>
      <aside class="grid gap-[18px] self-start" data-reveal="fade-up" data-reveal-delay="short">
        <nav aria-label="Оглавление" class="overflow-hidden rounded-xl border border-osp-border text-sm font-semibold text-osp-blue">
          <CertificationRequestDownload />
          <a v-for="item in contents" :key="item.id" :href="`#${item.id}`" class="applicant-toc-link border-t border-osp-border">
            <span aria-hidden="true" class="osp-arrow" /> {{ item.title }}
          </a>
        </nav>
        <AboutQuestionForm />
      </aside>
    </section>

    <section id="procedure" ref="procedure" aria-labelledby="procedure-title" class="osp-container scroll-mt-5 py-[52px] lg:pb-[68px]">
      <div data-reveal="fade-up" data-reveal-delay="short">
        <AboutSectionHeading id="procedure-title" centered>Процедура сертификации</AboutSectionHeading>
        <p class="mx-auto mt-5 max-w-[1010px] text-center text-base leading-[25px] text-osp-description">{{ content.processIntro[0] }}</p>
      </div>
      <ol class="applicant-timeline mx-auto mt-[29px] grid max-w-[990px] gap-[22px] lg:mt-[34px] lg:gap-6">
        <li v-for="(step, index) in content.steps" :key="step" class="applicant-step">
          <span class="step-number" aria-hidden="true">{{ index + 1 }}</span>
          <div
            class="step-card rounded-xl border border-osp-border bg-osp-light px-[19px] py-[17px] text-[15px] font-semibold leading-[23px]"
            data-reveal="fade-up"
            :style="{ '--motion-stagger-index': Math.min(index, 4) + 1 }"
          >
            <a v-if="index === 0" :href="publicAsset(certificationRequestUrl)" download="request.docx" class="hover:underline">{{ step }}</a>
            <template v-else>{{ step }}</template>
          </div>
        </li>
      </ol>
    </section>

    <ApplicantSection id="exam" title="Методы и критерии оценивания при первичной и повторной сертификации">
      <p v-for="paragraph in content.examIntro" :key="paragraph">{{ paragraph }}</p>
      <ApplicantChecklist :items="content.examMethods" />
      <p v-for="paragraph in content.examNotes" :key="paragraph">{{ paragraph }}</p>
    </ApplicantSection>

    <ApplicantSection id="decision" title="Принятие решений о возможности выдачи сертификата соответствия">
      <p v-for="paragraph in content.decision" :key="paragraph">{{ paragraph }}</p>
    </ApplicantSection>

    <ApplicantSection id="rights" title="Права и обязанности заявителей сертификации" tinted>
      <h3 class="text-lg font-bold text-osp-ink">Заявитель имеет право:</h3>
      <ApplicantChecklist :items="content.rights" />
      <h3 class="text-lg font-bold text-osp-ink">Заявитель обязуется:</h3>
      <ApplicantChecklist :items="content.duties" />
    </ApplicantSection>

    <ApplicantSection id="appeals" title="Рассмотрение жалоб и апелляций">
      <h3 class="text-lg font-bold text-osp-ink">Рассмотрение жалоб</h3>
      <p>{{ content.complaintIntro[0] }}</p>
      <ApplicantChecklist :items="content.complaintReasons" />
      <p v-for="paragraph in content.complaintNotes" :key="paragraph">{{ paragraph }}</p>
      <button type="button" class="applicant-form-button" @click="openForm">
        {{ forms.complaint }} <span aria-hidden="true" class="osp-arrow" />
      </button>

      <h3 class="text-lg font-bold text-osp-ink">Рассмотрение апелляций</h3>
      <p>{{ content.appealIntro[0] }}</p>
      <ApplicantChecklist :items="content.appealReasons" />
      <p v-for="paragraph in content.appealNotes" :key="paragraph">{{ paragraph }}</p>
      <button type="button" class="applicant-form-button" @click="openForm">
        {{ forms.appeal }} <span aria-hidden="true" class="osp-arrow" />
      </button>
    </ApplicantSection>

    <ApplicantSection id="application" title="Подача и регистрация заявки на сертификацию">
      <p v-for="paragraph in content.applicationIntro" :key="paragraph">{{ paragraph }}</p>
      <ApplicantChecklist :items="content.applicationContents" />
      <p>{{ content.applicationNote[0] }}</p>
    </ApplicantSection>

    <ApplicantSection id="rejection" title="Отклонение заявки">
      <p>Основанием для отклонения заявки может служить:</p>
      <ApplicantChecklist :items="content.rejectionReasons" />
      <p>{{ content.rejectionNote[0] }}</p>
    </ApplicantSection>

    <ApplicantSection id="certified" title="Требования, предъявляемые к сертифицированным лицам">
      <ApplicantChecklist :items="content.certifiedRequirements" />
    </ApplicantSection>

    <dialog
      ref="formsDialog"
      aria-labelledby="applicant-forms-title"
      class="applicant-dialog fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[532px] rounded-xl border border-osp-border bg-white p-[22px] text-osp-ink shadow-xl"
      @click.self="formsDialog?.close()"
      @close="restoreFocus"
    >
      <div>
        <div class="flex items-center justify-between gap-3">
          <h2 id="applicant-forms-title" class="text-[22px] leading-7 font-bold">Бланки жалоб и апелляций</h2>
          <button type="button" autofocus aria-label="Закрыть окно" class="size-7 shrink-0 text-xl text-osp-blue" @click="formsDialog?.close()">×</button>
        </div>
        <p class="my-3 text-sm leading-[22px] text-osp-description">
          Свяжитесь с органом по сертификации, чтобы получить бланк и уточнить порядок подачи.
        </p>
        <div class="grid gap-[13px] text-sm font-semibold text-osp-blue">
          <NuxtLink :to="ospLinks.contact.to" class="flex min-h-[41px] items-center justify-between gap-3 rounded-lg bg-osp-light px-3 hover:underline" @click="formsDialog?.close()">
            Перейти к контактам <span aria-hidden="true" class="osp-arrow" />
          </NuxtLink>
          <a :href="`mailto:${ospContacts.email}`" class="flex min-h-[41px] items-center justify-between gap-3 rounded-lg bg-osp-light px-3 hover:underline">
            Написать на {{ ospContacts.email }} <span aria-hidden="true" class="osp-arrow" />
          </a>
        </div>
      </div>
    </dialog>
  </main>
</template>

<style scoped>
.applicant-toc-link {
  display: flex;
  min-height: 41px;
  align-items: center;
  gap: 10px;
  padding: 9px 16px;
  line-height: 21px;
}

.applicant-toc-link:hover,
.applicant-toc-link:focus-visible {
  background: var(--color-osp-light);
}

.applicant-timeline {
  position: relative;
}

.applicant-timeline::before {
  position: absolute;
  inset-block: 35px;
  inset-inline-start: 16px;
  width: 1px;
  background: var(--color-osp-accent);
  content: '';
}

.applicant-step {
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

.applicant-form-button {
  display: inline-flex;
  min-height: 48px;
  width: fit-content;
  max-width: 100%;
  cursor: pointer;
  align-items: center;
  gap: 12px;
  border: 1px solid var(--color-osp-blue);
  border-radius: 8px;
  padding-inline: 17px;
  color: var(--color-osp-blue);
  font-size: 14px;
  font-weight: 600;
}

.applicant-form-button:hover {
  background: var(--color-osp-light);
}

.applicant-dialog::backdrop {
  background: rgb(5 30 70 / 20%);
}

@media (min-width: 64rem) {
  .applicant-timeline::before {
    inset-inline-start: 50%;
  }

  .applicant-step {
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

  .applicant-step:nth-child(odd) .step-card {
    grid-column: 1;
  }

  .step-card::before {
    position: absolute;
    top: 50%;
    right: calc(100% + 4px);
    width: 33px;
    height: 1px;
    background: var(--color-osp-accent);
    content: '';
  }

  .step-card::after {
    position: absolute;
    top: calc(50% - 4px);
    right: calc(100% + 4px);
    width: 9px;
    height: 9px;
    rotate: 45deg;
    border: solid var(--color-osp-accent);
    border-width: 1px 1px 0 0;
    content: '';
  }

  .applicant-step:nth-child(odd) .step-card::before,
  .applicant-step:nth-child(odd) .step-card::after {
    right: auto;
    left: calc(100% + 4px);
  }

  .applicant-step:nth-child(odd) .step-card::after {
    rotate: 225deg;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .applicant-dialog[open] {
    --motion-reveal-distance: 8px;
    animation: osp-fade-in-up 200ms var(--motion-ease-ui) both;
  }
}
</style>
