<script setup lang="ts">
const requestUrl = useRequestURL()
const socialImage = new URL("/og.png", requestUrl.origin).toString()

useSeoMeta({
  ogImage: socialImage,
  ogImageAlt: "Alex Fabian Yamba Auqui · Ingeniería de software, automatización e IA aplicada",
  twitterCard: "summary_large_image",
  twitterImage: socialImage,
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
