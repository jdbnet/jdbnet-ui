import './styles/tokens.css'
import { createApp } from 'vue'
import { initTheme } from './composables/useTheme'
import JdbBadge from './components/JdbBadge.vue'
import JdbBanner from './components/JdbBanner.vue'
import JdbButton from './components/JdbButton.vue'
import JdbCard from './components/JdbCard.vue'
import JdbInput from './components/JdbInput.vue'
import JdbLayout from './components/JdbLayout.vue'
import JdbModal from './components/JdbModal.vue'
import JdbSelect from './components/JdbSelect.vue'
import JdbSnow from './components/JdbSnow.vue'
import JdbTable from './components/JdbTable.vue'
import JdbToast from './components/JdbToast.vue'
import JdbToaster from './components/JdbToaster.vue'

const components = {
  JdbBadge,
  JdbBanner,
  JdbButton,
  JdbCard,
  JdbInput,
  JdbLayout,
  JdbModal,
  JdbSelect,
  JdbTable,
  JdbToast,
}

function mount(component) {
  const host = document.createElement('div')
  document.body.appendChild(host)
  createApp(component).mount(host)
}

export const JdbnetUI = {
  install(app, options = {}) {
    initTheme()
    for (const [name, component] of Object.entries(components)) {
      app.component(name, component)
    }
    if (typeof document === 'undefined') return
    if (options.snow !== false) mount(JdbSnow)
    mount(JdbToaster)
  },
}

export { components }
