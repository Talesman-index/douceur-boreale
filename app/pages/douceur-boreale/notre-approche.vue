<template>
  <div />
</template>

<script setup lang="ts">
definePageMeta({
  middleware: [
    () => navigateTo('/notre-approche', { redirectCode: 301 })
  ]
})

await navigateTo('/notre-approche', { redirectCode: 301, replace: true })
</script>

<style scoped></style>
