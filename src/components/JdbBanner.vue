<script setup>
defineProps({
  tone: {
    type: String,
    default: 'info',
    validator: (value) => ['info', 'error'].includes(value),
  },
  message: { type: String, default: '' },
})

defineEmits(['close'])
</script>

<template>
  <div class="jdb-banner" :class="tone === 'error' ? 'jdb-banner-error' : 'jdb-banner-info'" role="status">
    <span class="jdb-banner-text"><slot>{{ message }}</slot></span>
    <button type="button" class="jdb-banner-close" aria-label="Dismiss" @click="$emit('close')">
      <slot name="close">×</slot>
    </button>
  </div>
</template>
