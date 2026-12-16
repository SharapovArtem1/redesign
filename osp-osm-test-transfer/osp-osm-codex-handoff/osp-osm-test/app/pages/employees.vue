<script setup lang="ts">
useHead({ title: 'Сотрудники | ОСП ОСМ' })

const section = useTemplateRef<HTMLElement>('section')
const team = useTemplateRef<HTMLElement>('team')
useScrollReveal(section, team)

const examiner = {
  role: 'Экзаменатор по всей области аккредитации',
  education: 'высшее',
}
const employees = [
  {
    name: 'Сироткин Ростислав Олегович',
    role: 'Руководитель Органа по сертификации персонала (менеджер по качеству)',
    education: 'высшее, дополнительное профессиональное образование',
    experience: [
      'более 5 лет в области оценки соответствия',
      'Имеет ряд удостоверений о повышении квалификации, полученные в 2010–2024 гг',
    ],
  },
  { name: 'Будкин Юрий Валерьевич', ...examiner },
  { name: 'Пелипас Олег Вадимович', ...examiner },
]
</script>

<template>
  <main>
    <AboutBanner image="/osp-media/v1/employees.webp" page="Сотрудники" />

    <section aria-labelledby="employees-title" class="osp-container pt-[61px] pb-[60px]">
      <div ref="section" class="motion-intro">
        <div data-reveal="fade-up" data-reveal-delay="short">
          <AboutSectionHeading id="employees-title" centered>Сотрудники</AboutSectionHeading>
          <p class="mt-[26px] text-base leading-[26px] text-osp-description">
            В органе по сертификации персонала «Отдел системы менеджмента Федерального государственного бюджетного учреждения «Российский институт стандартизации» (ОСП ОСМ ФГБУ «Институт стандартизации») Приказом ФГБУ «Институт стандартизации» от 31.07.2024 № 113/3 сформирован Управляющий совет, который несёт ответственность за постоянное развитие системы менеджмента качества Органа по сертификации персонала.
          </p>
        </div>
      </div>
      <ul ref="team" class="motion-intro mt-[26px] grid items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
        <EmployeeCard
          v-for="(employee, index) in employees"
          :key="employee.name"
          :name="employee.name"
          data-reveal="slide-up"
          data-reveal-delay="medium"
          :style="{ '--motion-stagger-index': index }"
          class="rounded-[14px] border border-osp-border px-[25px] pt-[30px] pb-[22px] text-sm leading-[21px] text-osp-description"
        >
          <h3 class="mt-[25px] text-[21px] leading-7 font-bold tracking-[-0.012em] text-osp-ink">{{ employee.name }}</h3>
          <p class="mt-2 border-b border-osp-border pb-2">{{ employee.role }}</p>
          <dl class="mt-2">
            <dt class="font-bold text-osp-blue">Образование</dt>
            <dd class="mt-2">{{ employee.education }}</dd>
            <template v-if="employee.experience">
              <dt class="mt-[9px] font-bold text-osp-blue">Опыт работы</dt>
              <dd v-for="detail in employee.experience" :key="detail" class="mt-[9px]">{{ detail }}</dd>
            </template>
          </dl>
        </EmployeeCard>
      </ul>
    </section>
  </main>
</template>
