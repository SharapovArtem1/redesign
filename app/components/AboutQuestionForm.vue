<script setup lang="ts">
const dialog = useTemplateRef<HTMLDialogElement>('dialog')
const trigger = useTemplateRef<HTMLButtonElement>('trigger')
const categories = ['Service 1', 'Service 2', 'Service 3']
</script>

<template>
  <form class="grid gap-[10px] rounded-xl border border-osp-border bg-osp-light p-5" @submit.prevent="dialog?.showModal()">
    <label class="sr-only" for="question-name">Ф. И. О.</label>
    <input id="question-name" class="question-field" autocomplete="name" placeholder="Ф. И. О." required>
    <label class="sr-only" for="question-email">Email</label>
    <input id="question-email" class="question-field" type="email" autocomplete="email" placeholder="Email" required>
    <label class="sr-only" for="question-category">Категория вопроса</label>
    <select id="question-category" class="question-field" required>
      <option value="" selected disabled>Выбрать категорию вопроса</option>
      <option v-for="category in categories" :key="category">{{ category }}</option>
    </select>
    <label class="sr-only" for="question-text">Ваш вопрос</label>
    <textarea id="question-text" class="question-field resize-y py-3" placeholder="Ваш вопрос" required />
    <button ref="trigger" class="min-h-[46px] rounded-lg bg-osp-blue px-4 text-sm font-semibold text-white hover:bg-osp-footer" type="submit">
      Задать вопрос
    </button>
  </form>

  <dialog
    ref="dialog"
    aria-labelledby="question-dialog-title"
    class="question-dialog fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[532px] rounded-xl border border-osp-border bg-white p-[22px] text-osp-ink shadow-xl"
    @click.self="dialog?.close()"
    @close="trigger?.focus({ preventScroll: true })"
  >
    <div>
      <div class="flex items-center justify-between gap-4">
        <h2 id="question-dialog-title" class="text-[22px] leading-7 font-bold">Задать вопрос</h2>
        <button type="button" aria-label="Закрыть окно" autofocus class="size-7 text-xl text-osp-blue" @click="dialog?.close()">×</button>
      </div>
      <p class="my-3 text-sm leading-[22px] text-osp-description">
        Этот экран показывает форму. Чтобы обратиться в орган по сертификации, используйте телефон или электронную почту.
      </p>
      <NuxtLink :to="ospLinks.contact.to" class="flex min-h-[41px] items-center justify-between gap-3 rounded-lg bg-osp-light px-3 text-sm font-semibold text-osp-blue" @click="dialog?.close()">
        Открыть контакты <span aria-hidden="true" class="osp-arrow" />
      </NuxtLink>
    </div>
  </dialog>
</template>

<style scoped>
.question-field {
  min-height: 49px;
  min-width: 0;
  width: 100%;
  border: 1px solid var(--color-osp-border);
  border-radius: 8px;
  background: white;
  padding-inline: 13px;
  color: var(--color-osp-ink);
  font-size: 14px;
}

textarea.question-field {
  min-height: 103px;
}

.question-field::placeholder,
select:invalid {
  color: #536b80;
}

.question-dialog::backdrop {
  background: rgb(5 30 70 / 20%);
}

@media (prefers-reduced-motion: no-preference) {
  .question-dialog[open] {
    --motion-reveal-distance: 8px;
    animation: osp-fade-in-up 200ms var(--motion-ease-ui) both;
  }
}
</style>
