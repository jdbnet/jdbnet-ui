import { ref } from 'vue'

const toasts = ref([])
let nextId = 1

function push(message, options = {}) {
  const id = nextId++
  const tone = options.tone || 'info'
  const duration = options.duration ?? 4000
  toasts.value = [...toasts.value, { id, message, tone }]
  if (duration > 0) {
    window.setTimeout(() => dismiss(id), duration)
  }
  return id
}

function dismiss(id) {
  toasts.value = toasts.value.filter((toast) => toast.id !== id)
}

export function useToast() {
  return {
    toasts,
    show: push,
    dismiss,
    info: (message, options = {}) => push(message, { ...options, tone: 'info' }),
    success: (message, options = {}) => push(message, { ...options, tone: 'success' }),
    error: (message, options = {}) => push(message, { ...options, tone: 'error' }),
  }
}
