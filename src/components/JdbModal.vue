<script setup>
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'

const props = defineProps({
  open: { type: Boolean, default: false },
  title: { type: String, default: '' },
})

const emit = defineEmits(['close'])
const dialog = ref(null)
let previousFocus = null

function onKeydown(event) {
  if (event.key === 'Escape') {
    emit('close')
    return
  }
  if (event.key !== 'Tab' || !dialog.value) return
  const focusable = [...dialog.value.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')]
    .filter((node) => !node.disabled)
  if (focusable.length === 0) return
  const first = focusable[0]
  const last = focusable[focusable.length - 1]
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

watch(
  () => props.open,
  async (isOpen) => {
    if (isOpen) {
      previousFocus = document.activeElement
      document.addEventListener('keydown', onKeydown)
      await nextTick()
      dialog.value?.querySelector('button, [href], input, select, textarea')?.focus()
    } else {
      document.removeEventListener('keydown', onKeydown)
      if (previousFocus instanceof HTMLElement) previousFocus.focus()
    }
  },
)

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <div v-if="open" class="jdb-modal-backdrop" @click.self="emit('close')">
    <div ref="dialog" class="jdb-modal" role="dialog" aria-modal="true" :aria-label="title">
      <header class="jdb-modal-head">
        <h2 class="jdb-modal-title">{{ title }}</h2>
        <button type="button" class="jdb-icon-btn" aria-label="Close" @click="emit('close')">×</button>
      </header>
      <div class="jdb-modal-body">
        <slot />
      </div>
      <footer v-if="$slots.footer" class="jdb-modal-foot">
        <slot name="footer" />
      </footer>
    </div>
  </div>
</template>
