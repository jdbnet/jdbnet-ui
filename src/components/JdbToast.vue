<script setup>
defineProps({
  message: { type: String, required: true },
  tone: {
    type: String,
    default: 'info',
    validator: (value) => ['info', 'success', 'error'].includes(value),
  },
})

defineEmits(['close'])
</script>

<template>
  <div class="jdb-toast" :class="`jdb-toast-${tone}`" role="status">
    <span class="jdb-toast-text">{{ message }}</span>
    <button type="button" class="jdb-banner-close" aria-label="Dismiss" @click="$emit('close')">×</button>
  </div>
</template>
