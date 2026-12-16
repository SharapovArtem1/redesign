<script setup lang="ts">
import type { ExpertRecord } from '~/utils/expertRegistry'

const props = defineProps<{ title: string, records: readonly ExpertRecord[] }>()

const controls = useTemplateRef<HTMLElement>('controls')
const tableBlock = useTemplateRef<HTMLElement>('tableBlock')
useScrollReveal(controls, tableBlock)

const query = ref('')
const submittedQuery = ref('')
const examplesOpen = ref(false)
const sort = ref<'none' | 'ascending' | 'descending'>('none')
const currentPage = ref(1)
const searchField = useTemplateRef<HTMLInputElement>('searchField')
const emptyDialog = useTemplateRef<HTMLDialogElement>('emptyDialog')
const findButton = useTemplateRef<HTMLButtonElement>('findButton')
const pageSize = 10
const examples = ['Пучков', 'Иванов']
const hasRecords = computed(() => props.records.length > 0)

const normalize = (text: string) => text.trim().toLocaleLowerCase('ru').replace(/ё/g, 'е').replace(/\s+/g, ' ')
const normalizeCertificate = (text: string) => normalize(text)
  .replace(/[‐‑‒–—−]/g, '-')
  .replace(/[\s-]/g, '')
  .replace(/н/g, 'h')
  .replace(/с/g, 'c')
  .replace(/п/g, 'p')

const matchingRecords = computed(() => {
  const name = normalize(submittedQuery.value)
  const certificate = normalizeCertificate(submittedQuery.value)
  const matches = props.records.filter(record =>
    normalize(record.fullName).includes(name)
    || (certificate.length > 0 && normalizeCertificate(record.certificate).includes(certificate)),
  )
  if (sort.value === 'none') return matches
  const direction = sort.value === 'ascending' ? 1 : -1
  return matches.sort((a, b) => direction * a.fullName.localeCompare(b.fullName, 'ru'))
})

const totalPages = computed(() => Math.max(1, Math.ceil(matchingRecords.value.length / pageSize)))
const firstIndex = computed(() => (currentPage.value - 1) * pageSize)
const visibleRecords = computed(() => matchingRecords.value.slice(firstIndex.value, firstIndex.value + pageSize))
const recordPluralRules = new Intl.PluralRules('ru-RU')
const recordForms: Record<Intl.LDMLPluralRule, string> = {
  zero: 'записей',
  one: 'запись',
  two: 'записи',
  few: 'записи',
  many: 'записей',
  other: 'записи',
}
const countText = computed(() => {
  const total = matchingRecords.value.length
  const totalLabel = `${total} ${recordForms[recordPluralRules.select(total)]}`
  if (totalPages.value === 1) return `Показано ${totalLabel}`
  const last = firstIndex.value + visibleRecords.value.length
  return `Показано с ${firstIndex.value + 1} по ${last} (всего ${totalLabel})`
})

function showExamples() {
  examplesOpen.value = hasRecords.value && !query.value
}

function closeExamples() {
  searchField.value?.focus({ preventScroll: true })
  examplesOpen.value = false
}

function closeExamplesOnBlur(event: FocusEvent) {
  if (
    event.currentTarget instanceof HTMLElement
    && (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget))
  ) {
    examplesOpen.value = false
  }
}

function chooseExample(example: string) {
  query.value = example
  closeExamples()
}

function submitSearch() {
  examplesOpen.value = false
  if (!hasRecords.value) {
    emptyDialog.value?.showModal()
    return
  }
  submittedQuery.value = query.value.trim()
  currentPage.value = 1
}

function resetSearch() {
  query.value = ''
  submittedQuery.value = ''
  currentPage.value = 1
  closeExamples()
}

function toggleSort() {
  sort.value = sort.value === 'ascending' ? 'descending' : 'ascending'
  currentPage.value = 1
}
</script>

<template>
  <section class="osp-container registry-section" aria-labelledby="expert-registry-title">
    <div ref="controls" class="motion-intro registry-controls">
      <div data-reveal="fade-up" data-reveal-delay="short">
        <AboutSectionHeading id="expert-registry-title" centered>{{ title }}</AboutSectionHeading>

        <form class="registry-search" @submit.prevent="submitSearch">
          <label for="registry-query" class="search-label">Поиск</label>
          <div
            class="search-field"
            @focusout="closeExamplesOnBlur"
            @keydown.escape="examplesOpen && closeExamples()"
          >
            <span class="search-icon" aria-hidden="true" />
            <input
              id="registry-query"
              ref="searchField"
              v-model="query"
              type="search"
              autocomplete="off"
              placeholder="Ф. И. О. или номер сертификата"
              @focus="showExamples"
              @click="showExamples"
              @input="examplesOpen = false"
            >
            <button v-if="query" type="button" class="icon-button clear-search" aria-label="Очистить поиск" @click="resetSearch">×</button>
            <div v-if="examplesOpen" class="search-examples" aria-label="Примеры запроса">
              <div class="examples-heading">
                <strong>Примеры запроса</strong>
                <button type="button" class="icon-button" aria-label="Закрыть примеры" @click="closeExamples">×</button>
              </div>
              <button v-for="example in examples" :key="example" type="button" class="example" @click="chooseExample(example)">
                {{ example }}
              </button>
            </div>
          </div>
          <button ref="findButton" type="submit" class="find-button">Найти</button>
        </form>
      </div>
    </div>

    <div ref="tableBlock" class="motion-intro registry-results">
      <div data-reveal="fade-up" data-reveal-delay="medium">
        <div class="registry-frame">
          <div class="table-scroll" tabindex="0" role="region" aria-label="Таблица экспертов">
            <table aria-labelledby="expert-registry-title">
              <colgroup>
                <col style="width: 4.55%">
                <col style="width: 15.15%">
                <col style="width: 13%">
                <col style="width: 15.3%">
                <col style="width: 14.3%">
                <col style="width: 9.9%">
                <col style="width: 11.3%">
                <col>
              </colgroup>
              <thead>
                <tr>
                  <th scope="col">№ п/п</th>
                  <th scope="col" :aria-sort="hasRecords ? sort : undefined">
                    <button v-if="hasRecords" type="button" class="sort-button" @click="toggleSort">
                      Ф. И. О.<br>сертифицированного<br>лица
                      <span v-if="sort !== 'none'" class="sort-indicator" aria-hidden="true">
                        {{ sort === 'ascending' ? '↑' : '↓' }}
                      </span>
                    </button>
                    <template v-else>Ф. И. О.<br>сертифицированного<br>лица</template>
                  </th>
                  <th scope="col">Заявитель</th>
                  <th scope="col">Номер и дата сертификата соответствия</th>
                  <th scope="col">Документ национальной системы стандартизации</th>
                  <th scope="col">Экзаменатор</th>
                  <th scope="col">Руководитель<br>органа по сертификации</th>
                  <th scope="col">Статус<br>сертификата</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="record in visibleRecords" :key="record.id">
                  <td>{{ record.id }}</td>
                  <td class="expert-name">{{ record.fullName }}</td>
                  <td>{{ record.applicant }}</td>
                  <td><span class="certificate-number">{{ record.certificate }} от</span><br>{{ record.date }}</td>
                  <td>{{ record.standard }}</td>
                  <td>{{ record.examiner }}</td>
                  <td>{{ record.lead }}</td>
                  <td><span class="certificate-status">{{ record.status }}</span></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div v-if="visibleRecords.length === 0" class="registry-empty" :class="{ 'registry-empty-filtered': hasRecords }">
            <span class="search-icon" aria-hidden="true" />
            <p>{{ hasRecords ? 'Ничего не найдено' : 'В реестре пока нет записей' }}</p>
            <button v-if="hasRecords" type="button" class="reset-button" @click="resetSearch">Сбросить поиск</button>
          </div>
        </div>

        <div class="registry-summary">
          <p aria-live="polite">{{ countText }}</p>
          <nav class="registry-pagination" aria-label="Страницы реестра">
            <button type="button" :disabled="currentPage === 1" @click="currentPage--">Назад</button>
            <span aria-current="page">{{ currentPage }}</span>
            <button type="button" :disabled="currentPage >= totalPages" @click="currentPage++">Далее</button>
          </nav>
        </div>
      </div>
    </div>

    <dialog
      ref="emptyDialog"
      class="registry-dialog"
      aria-labelledby="empty-registry-dialog-title"
      @click.self="emptyDialog?.close()"
      @close="findButton?.focus({ preventScroll: true })"
    >
      <div class="empty-dialog-content">
        <div class="examples-heading">
          <h2 id="empty-registry-dialog-title">В реестре пока нет записей</h2>
          <button type="button" class="icon-button" aria-label="Закрыть окно" @click="emptyDialog?.close()">×</button>
        </div>
        <p>Здесь появятся данные о выданных сертификатах.</p>
        <button type="button" class="example return-to-table" autofocus @click="emptyDialog?.close()">
          Вернуться к таблице <span aria-hidden="true" class="osp-arrow" />
        </button>
      </div>
    </dialog>
  </section>
</template>

<style scoped>
.registry-section {
  padding-block: 55px;
}

.registry-controls {
  position: relative;
  z-index: 1;
}

.registry-search {
  display: grid;
  grid-template-columns: minmax(0, 362px) auto;
  column-gap: 10px;
  row-gap: 7px;
  justify-content: end;
  align-items: center;
  margin-block-start: 23px;
  font-size: 14px;
}

.search-label,
.find-button,
.reset-button,
.example {
  font-weight: 600;
}

.search-label {
  grid-column: 1 / -1;
}

.search-field {
  position: relative;
  display: flex;
  height: 43px;
  min-width: 0;
  align-items: center;
  gap: 12px;
  border: 1px solid var(--color-osp-border);
  border-radius: 9px;
  background: white;
  padding-inline: 14px;
}

.search-field:focus-within {
  outline: 1px solid var(--color-osp-blue);
}

.search-field input {
  width: 100%;
  min-width: 0;
  height: 100%;
  font-size: 13px;
  outline: none;
}

.search-field input::placeholder,
.registry-summary {
  color: #536b80;
}

.search-field input::-webkit-search-cancel-button {
  appearance: none;
}

.search-icon {
  position: relative;
  display: inline-block;
  width: 13px;
  height: 13px;
  flex: none;
  color: var(--color-osp-blue);
}

.search-icon::before {
  position: absolute;
  inset: 0 2px 2px 0;
  border: 1px solid currentColor;
  border-radius: 50%;
  content: '';
}

.search-icon::after {
  position: absolute;
  inset-inline-end: 0;
  inset-block-end: 1px;
  width: 5px;
  height: 1px;
  rotate: 45deg;
  background: currentColor;
  content: '';
}

.find-button {
  height: 43px;
  padding-inline: 18px;
  cursor: pointer;
  border-radius: 9px;
  background: var(--color-osp-blue);
  color: white;
}

.find-button:hover {
  background: var(--color-osp-footer);
}

.icon-button {
  display: grid;
  width: 28px;
  height: 28px;
  flex: none;
  place-items: center;
  cursor: pointer;
  color: var(--color-osp-blue);
  font-size: 21px;
  font-weight: 400;
  line-height: 1;
}

.search-examples {
  position: absolute;
  z-index: 3;
  inset-inline: -1px;
  inset-block-start: calc(100% + 7px);
  display: grid;
  gap: 6px;
  border: 1px solid var(--color-osp-border);
  border-radius: 10px;
  background: white;
  padding: 8px 11px 10px;
  color: var(--color-osp-blue);
  box-shadow: 0 6px 15px rgb(3 30 69 / 20%);
}

.examples-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.search-examples strong {
  font-size: 12px;
  font-weight: 600;
}

.search-examples .icon-button {
  width: 17px;
  height: 19px;
  font-size: 17px;
}

.example {
  min-height: 37px;
  cursor: pointer;
  border-radius: 6px;
  background: var(--color-osp-light);
  padding: 7px 11px;
  color: var(--color-osp-blue);
  text-align: start;
}

.example:hover,
.example:focus-visible {
  background: #dceff2;
}

.registry-results {
  margin-block-start: 23px;
}

.registry-frame {
  overflow: hidden;
  border: 1px solid var(--color-osp-border);
  border-radius: 12px;
}

.table-scroll {
  overflow: auto;
  overscroll-behavior-inline: contain;
}

.table-scroll:focus-visible {
  outline: 2px solid var(--color-osp-blue);
  outline-offset: -2px;
}

table {
  width: 100%;
  min-width: 1120px;
  border-collapse: separate;
  border-spacing: 0;
  table-layout: fixed;
  font-size: 12px;
  line-height: 18px;
  text-align: start;
}

th,
td {
  padding: 12px 5px 12px 16px;
  vertical-align: middle;
}

th {
  padding-block: 15px;
  background: var(--color-osp-light);
  color: var(--color-osp-ink);
  font-weight: 700;
}

td {
  border-top: 1px solid var(--color-osp-border);
  color: var(--color-osp-description);
}

tbody tr:nth-child(even) {
  background: #f6f8f9;
}

.expert-name {
  padding-inline-end: 0;
  color: var(--color-osp-ink);
  font-weight: 600;
  letter-spacing: -0.006em;
}

.certificate-number {
  white-space: nowrap;
}

.sort-button {
  position: relative;
  display: block;
  width: 100%;
  cursor: pointer;
  text-align: start;
}

.sort-button:hover {
  text-decoration: underline;
}

.sort-indicator {
  position: absolute;
  inset-inline-end: 2px;
  inset-block-start: 0;
  color: var(--color-osp-blue);
}

.certificate-status {
  display: inline-block;
  border-radius: 6px;
  background: #e5f4ed;
  padding: 4px 16px;
  color: #196349;
  font-size: 11px;
  font-weight: 600;
  white-space: nowrap;
}

.registry-empty {
  display: grid;
  min-height: 130px;
  align-content: center;
  justify-items: center;
  gap: 9px;
  border-top: 1px solid var(--color-osp-border);
  padding: 15px;
  font-size: 19px;
  font-weight: 700;
  text-align: center;
}

.registry-empty-filtered {
  min-height: 158px;
}

.registry-empty .search-icon {
  width: 20px;
  height: 20px;
}

.registry-empty .search-icon::before {
  inset: 0 3px 3px 0;
  border-width: 2px;
}

.registry-empty .search-icon::after {
  width: 7px;
  height: 2px;
}

.reset-button {
  cursor: pointer;
  color: var(--color-osp-blue);
  font-size: 14px;
}

.reset-button:hover {
  text-decoration: underline;
}

.registry-summary {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-block-start: 23px;
  font-size: 13px;
}

.registry-pagination {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-inline-end: clamp(0px, 8.5%, 108px);
  font-size: 12px;
}

.registry-pagination span {
  display: grid;
  min-width: 35px;
  min-height: 34px;
  place-items: center;
  border-radius: 8px;
  background: var(--color-osp-blue);
  color: white;
  font-weight: 700;
}

.registry-pagination button:not(:disabled) {
  cursor: pointer;
}

.registry-pagination button:first-child {
  margin-inline-end: 28px;
}

.registry-dialog {
  position: fixed;
  inset: 0;
  width: min(532px, calc(100% - 32px));
  margin: auto;
  border: 1px solid var(--color-osp-border);
  border-radius: 12px;
  background: white;
  padding: 22px;
  color: var(--color-osp-ink);
  box-shadow: 0 8px 20px rgb(3 30 69 / 20%);
}

.registry-dialog::backdrop {
  background: rgb(5 30 70 / 20%);
}

.empty-dialog-content {
  display: grid;
  gap: 12px;
  font-size: 14px;
}

.empty-dialog-content h2 {
  font-size: 22px;
  font-weight: 700;
  line-height: 28px;
}

.empty-dialog-content p {
  color: var(--color-osp-description);
  line-height: 22px;
}

.return-to-table {
  display: flex;
  min-height: 41px;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

@media (width < 40rem) {
  .registry-section {
    padding-block: 40px;
  }

  .registry-search {
    grid-template-columns: minmax(0, 1fr) auto;
  }

  .registry-pagination {
    margin-inline-end: 0;
  }

  .registry-pagination button:first-child {
    margin-inline-end: 0;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .search-field {
    transition: box-shadow var(--motion-duration-ui) var(--motion-ease-ui);
  }

  .search-field:focus-within {
    box-shadow: 0 0 0 4px rgb(0 134 161 / 10%);
  }

  .search-examples {
    --motion-reveal-distance: 6px;
    animation: osp-fade-in-up var(--motion-duration-ui) var(--motion-ease-enter);
  }

  tbody tr {
    transition: background-color var(--motion-duration-ui);
  }

  tbody tr:hover {
    background-color: var(--color-osp-light);
  }

  .registry-dialog[open] {
    --motion-reveal-distance: 8px;
    animation: osp-fade-in-up 200ms var(--motion-ease-ui) both;
  }
}
</style>
