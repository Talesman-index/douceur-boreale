<template>
  <div />
</template>

<script setup lang="ts">
definePageMeta({
  middleware: [
    () => navigateTo('/', { redirectCode: 301 })
  ]
})

await navigateTo('/', { redirectCode: 301, replace: true })
</script>

<style scoped></style>
