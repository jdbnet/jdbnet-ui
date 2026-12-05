<script setup>
import { useToast } from '../composables/useToast'
import JdbToast from './JdbToast.vue'

const { toasts, dismiss } = useToast()
</script>

<template>
  <div class="jdb-toaster" aria-live="polite">
    <JdbToast
      v-for="toast in toasts"
      :key="toast.id"
      :message="toast.message"
      :tone="toast.tone"
      @close="dismiss(toast.id)"
    />
  </div>
</template>
