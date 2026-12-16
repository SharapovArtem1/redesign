<template>
  <div class="flex min-h-screen flex-col bg-white font-sans text-osp-ink">
    <SiteHeader />
    <slot />
    <SiteFooter :key="$route.path" />
  </div>
</template>
