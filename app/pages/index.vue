<template>
  <div />
</template>

<script setup lang="ts">
definePageMeta({
  middleware: [
    () => navigateTo('/douceur-boreale', { redirectCode: 301 })
  ]
})

await navigateTo('/douceur-boreale', { redirectCode: 301, replace: true })
</script>
