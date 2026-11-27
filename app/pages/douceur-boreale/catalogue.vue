<template>
  <div />
</template>

<script setup lang="ts">
definePageMeta({
  middleware: [
    () => navigateTo('/catalogue', { redirectCode: 301 })
  ]
})

await navigateTo('/catalogue', { redirectCode: 301, replace: true })
</script>

<style scoped></style>
