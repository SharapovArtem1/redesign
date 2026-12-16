<script setup lang="ts">
const publicAsset = usePublicAsset()
</script>

<template>
  <a
    :href="publicAsset(certificationRequestUrl)"
    download="request.docx"
    class="flex min-h-[41px] items-center gap-3 px-4 py-[9px] leading-[21px] hover:bg-osp-light focus-visible:bg-osp-light"
  >
    <svg aria-hidden="true" class="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 3v13m-5-5 5 5 5-5M4 17v4h16v-4" />
    </svg>
    <span>Заявление на сертификацию персонала</span>
  </a>
</template>
