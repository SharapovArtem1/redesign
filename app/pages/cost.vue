<script setup lang="ts">
useHead({ title: 'Стоимость | ОСП ОСМ' })

const section = useTemplateRef<HTMLElement>('section')
useScrollReveal(section)
</script>

<template>
  <main>
    <AboutBanner image="/osp-media/v1/cost.webp" title="Стоимость" />

    <section ref="section" aria-labelledby="cost-title" class="osp-container cost-section">
      <div data-reveal="fade-up" data-reveal-delay="short">
        <AboutSectionHeading id="cost-title" centered>Стоимость</AboutSectionHeading>
        <div class="cost-panel">
          <p>
            Процедуры сертификации персонала и инспекционного контроля за сертифицированным персоналом осуществляются на основании договора между органом по сертификации и заявителем. Все расходы на проведение сертификации и инспекционного контроля несут заявители.
          </p>
          <p>
            Ориентировочная стоимость сертификации одного специалиста — <strong class="font-bold">20 тысяч рублей</strong>. Точная стоимость определяется на этапе оценки запроса органом по сертификации в соответствии с действующей в органе по сертификации методикой определения стоимости сертификации и инспекционного контроля.
          </p>
          <p>
            Оплата работ по сертификации персонала производится заявителем полностью до начала выполнения работ по сертификации персонала. Оплата работ по сертификации персонала не зависит от полученных результатов.
          </p>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.cost-section {
  padding-block: 48px;
}

.cost-panel {
  display: grid;
  gap: 16px;
  margin-block-start: 27px;
  border: 1px solid var(--color-osp-border);
  border-radius: 13px;
  padding: 23px 20px;
  color: var(--color-osp-description);
  font-size: 17px;
  line-height: 26px;
}

@media (min-width: 40rem) {
  .cost-panel {
    padding-inline: 30px;
  }
}

@media (min-width: 64rem) {
  .cost-section {
    padding-block: 65px;
  }
}
</style>
