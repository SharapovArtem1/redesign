<script setup lang="ts">
const publicAsset = usePublicAsset()

useHead({ title: 'Область деятельности | ОСП ОСМ' })

const activity = useTemplateRef<HTMLElement>('activity')
const documents = useTemplateRef<HTMLElement>('documents')
useScrollReveal(activity, documents)

const areas = ['Стандартизация', 'Оценка соответствия', 'Системы менеджмента']
const standards = [
  ['ГОСТ Р ИСО/МЭК 17024–2017', '«Оценка соответствия. Общие требования к органам, проводящим сертификацию персонала»'],
  ['ГОСТ Р 56937–2016', '«Оценка соответствия. Правила проведения добровольной сертификации персонала»'],
  ['ГОСТ Р 1.17-2017', '«Стандартизация в Российской Федерации. Эксперт по стандартизации. Общие требования»'],
  ['ГОСТ Р 56041-2014', '«Оценка соответствия. Требования к экспертам по сертификации продукции, услуг, процессов»'],
  ['ГОСТ Р ИСО 19011-2021', '«Оценка соответствия. Руководящие указания по проведению аудита систем менеджмента»'],
  ['ГОСТ Р 57523-2017', '«Бережливое производство. Руководство по системе подготовки персонала»'],
  ['ГОСТ Р 66.0.01-2017', '«Оценка опыта и деловой репутации субъектов предпринимательской деятельности. Национальная система стандартов. Общие положения, требования и руководящие принципы»'],
  ['ГОСТ Р 57625-2017/ISO/TS 14071:2014', '«Экологический менеджмент. Оценка жизненного цикла. Процессы критического анализа и компетенции эксперта-рецензента»'],
  ['Правила функционирования', 'Системы добровольной сертификации (регистрационный № РОСС RU.0001.03НСС0)'],
  ['Схема сертификации', 'п.5 ДП-ФИС-ОСП-7;8;9-06-2024'],
  ['РК-ФИС-ОСП-01-2024', '«Система менеджмента качества органа по сертификации персонала. Руководство по качеству»'],
  ['ДП-ФИС-ОСП-7;8;9-06-2024', '«Система менеджмента качества органа по сертификации персонала. Документированная процедура «Сертификация персонала»'],
]
</script>

<template>
  <main>
    <AboutBanner image="/osp-media/v1/activity.webp" page="Область деятельности" />

    <section ref="activity" aria-labelledby="activity-title" class="motion-intro osp-container pt-[61px]">
      <div data-reveal="fade-up" data-reveal-delay="short" class="border-b border-osp-border pb-[23px]">
        <AboutSectionHeading id="activity-title">Область деятельности</AboutSectionHeading>
        <p class="mt-6 text-[17px] leading-[27px] text-osp-description">
          Областью деятельности Органа по сертификации персонала «Отдел системы менеджмента федерального государственного бюджетного учреждения «Российский институт стандартизации» (ОСП ОСМ ФГБУ «Институт стандартизации») в Системе добровольной сертификации (регистрационный № РОСС RU.0001.03НСС0) является осуществление независимой оценки соответствия специалистов в области стандартизации, оценки соответствия и систем менеджмента требованиям, установленным в схеме сертификации и документах по стандартизации в пределах соответствующей области профессиональной деятельности: стандартизация, оценка соответствия, системы менеджмента.
        </p>
        <ul class="mt-6 grid gap-[23px] text-base leading-[26px] text-osp-description">
          <li v-for="(area, index) in areas" :key="area" class="flex items-center gap-[15px]" data-reveal="zoom-in" :style="{ '--motion-stagger-index': index + 1 }">
            <img :src="publicAsset('/osp-home/icons/check.svg')" width="16" height="16" class="document-icon shrink-0" alt=""> {{ area }}
          </li>
        </ul>
      </div>
    </section>

    <section ref="documents" aria-labelledby="documents-title" class="osp-container pt-6 pb-[60px]">
      <div data-reveal="fade-up" data-reveal-delay="short">
        <AboutSectionHeading id="documents-title">Документы</AboutSectionHeading>
        <p class="mt-6 text-base leading-6 text-osp-description">
          Перечень документов, используемых при сертификации персонала, определяющих требования к процедуре и объектам сертификации:
        </p>
        <ul class="mt-[25px] overflow-hidden rounded-xl border-y border-osp-border">
          <li v-for="[title, description] in standards" :key="title" class="grid grid-cols-[18px_minmax(0,1fr)] items-center gap-[17px] px-5 py-4 even:bg-[#f6f8f9] [&+div]:border-t [&+div]:border-osp-border">
            <img :src="publicAsset('/osp-home/icons/file-text.svg')" width="18" height="18" class="document-icon" alt="">
            <div class="min-w-0 wrap-anywhere">
              <h3 class="font-bold leading-6">{{ title }}</h3>
              <p class="mt-1 text-[15px] leading-[22px] text-osp-description">{{ description }}</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  </main>
</template>

<style scoped>
.document-icon {
  filter: invert(19%) sepia(75%) saturate(1737%) hue-rotate(160deg) brightness(87%);
}
</style>
