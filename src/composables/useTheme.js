import { computed, ref } from 'vue'

export const THEME_STORAGE_KEY = 'jdbnet-ui:theme'

const mode = ref('system')
const systemDark = ref(false)
let started = false

function readStoredMode() {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY)
    if (stored === 'light' || stored === 'dark' || stored === 'system') return stored
  } catch {
    // Private browsing can block storage. Fall back to the system setting.
  }
  return 'system'
}

function apply() {
  if (typeof document === 'undefined') return
  const dark = mode.value === 'dark' || (mode.value === 'system' && systemDark.value)
  document.documentElement.classList.toggle('dark', dark)
}

export function initTheme() {
  if (typeof window === 'undefined' || started) {
    apply()
    return
  }
  started = true
  mode.value = readStoredMode()
  const query = window.matchMedia('(prefers-color-scheme: dark)')
  systemDark.value = query.matches
  query.addEventListener('change', (event) => {
    systemDark.value = event.matches
    apply()
  })
  apply()
}

export function useTheme() {
  initTheme()

  const resolved = computed(() => {
    if (mode.value === 'system') return systemDark.value ? 'dark' : 'light'
    return mode.value
  })

  function setMode(next) {
    if (next !== 'light' && next !== 'dark' && next !== 'system') return
    mode.value = next
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch {
      // Ignore storage failures and still apply the choice for this visit.
    }
    apply()
  }

  return { mode, resolved, setMode }
}
