<script setup>
defineProps({
  tone: {
    type: String,
    default: 'neutral',
    validator: (value) => ['neutral', 'running', 'stopped', 'warn', 'error'].includes(value),
  },
})
</script>

<template>
  <span class="jdb-badge" :class="tone === 'stopped' ? 'jdb-badge-neutral' : `jdb-badge-${tone}`">
    <slot />
  </span>
</template>
