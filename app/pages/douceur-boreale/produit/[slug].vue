<template>
  <div />
</template>

<script setup lang="ts">
const route = useRoute()
const slug = route.params.slug as string

definePageMeta({
  middleware: [
    (to) => navigateTo(`/produit/${to.params.slug}`, { redirectCode: 301 })
  ]
})

await navigateTo(`/produit/${slug}`, { redirectCode: 301, replace: true })
</script>

<style scoped></style>
