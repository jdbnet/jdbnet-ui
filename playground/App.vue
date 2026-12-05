<script setup>
import { ref } from 'vue'
import { Box, LayoutDashboard } from '@lucide/vue'
import {
  JdbBadge,
  JdbBanner,
  JdbButton,
  JdbCard,
  JdbInput,
  JdbLayout,
  JdbModal,
  JdbSelect,
  JdbTable,
  useTheme,
  useToast,
} from '@jdbnet/ui'

const { mode, resolved, setMode } = useTheme()
const toast = useToast()

const name = ref('Harbour')
const role = ref('admin')
const modalOpen = ref(false)
const banner = ref('This page banner uses JdbBanner.')

const groups = [
  {
    label: 'Overview',
    items: [{ to: '/', label: 'Playground', icon: LayoutDashboard, match: (path) => path === '/' }],
  },
  {
    label: 'Library',
    items: [{ to: '/library', label: 'Components', icon: Box, badge: 3, match: (path) => path.startsWith('/library') }],
  },
]

const columns = [
  { key: 'name', label: 'Name' },
  { key: 'status', label: 'Status' },
]

const rows = [
  { id: 1, name: 'api', status: 'Running' },
  { id: 2, name: 'worker', status: 'Stopped' },
]

const roles = [
  { value: 'admin', label: 'Admin' },
  { value: 'read', label: 'Read only' },
]
</script>

<template>
  <JdbLayout
    title="jdbnet-ui"
    subtitle="Playground"
    page-title="Components"
    :groups="groups"
    :banner="banner"
    banner-tone="info"
    @banner-close="banner = ''"
  >
    <template #footer>
      <div class="jdb-row">
        <JdbButton
          variant="secondary"
          :aria-pressed="mode === 'light'"
          @click="setMode('light')"
        >
          Light
        </JdbButton>
        <JdbButton variant="secondary" @click="setMode('dark')">Dark</JdbButton>
        <JdbButton variant="secondary" @click="setMode('system')">System</JdbButton>
      </div>
      <p class="jdb-muted" style="margin: 0.5rem 0 0; font-size: 0.75rem">
        Mode {{ mode }}, showing {{ resolved }}.
      </p>
    </template>

    <div class="jdb-stack">
      <JdbCard>
        <h2 style="margin: 0 0 0.75rem; font-size: 1rem">Buttons and badges</h2>
        <div class="jdb-row">
          <JdbButton>Primary</JdbButton>
          <JdbButton variant="secondary">Secondary</JdbButton>
          <JdbButton variant="ghost">Ghost</JdbButton>
          <JdbButton variant="danger">Danger</JdbButton>
          <JdbButton disabled>Disabled</JdbButton>
        </div>
        <div class="jdb-row" style="margin-top: 0.75rem">
          <JdbBadge tone="running">Running</JdbBadge>
          <JdbBadge tone="stopped">Stopped</JdbBadge>
          <JdbBadge tone="warn">Warning</JdbBadge>
          <JdbBadge tone="error">Error</JdbBadge>
        </div>
      </JdbCard>

      <JdbCard>
        <h2 style="margin: 0 0 0.75rem; font-size: 1rem">Fields</h2>
        <div class="jdb-stack">
          <label>
            <span class="jdb-muted">Name</span>
            <JdbInput v-model="name" placeholder="Name" />
          </label>
          <label>
            <span class="jdb-muted">Role</span>
            <JdbSelect id="role" v-model="role" :options="roles" />
          </label>
        </div>
      </JdbCard>

      <JdbCard>
        <h2 style="margin: 0 0 0.75rem; font-size: 1rem">Table</h2>
        <JdbTable :columns="columns" :rows="rows" />
      </JdbCard>

      <JdbCard>
        <h2 style="margin: 0 0 0.75rem; font-size: 1rem">Banner, modal and toast</h2>
        <JdbBanner tone="error" message="Something needs attention." @close="() => {}" />
        <div class="jdb-row">
          <JdbButton variant="secondary" @click="modalOpen = true">Open modal</JdbButton>
          <JdbButton variant="secondary" @click="toast.info('Saved your settings.')">Info toast</JdbButton>
          <JdbButton variant="secondary" @click="toast.success('Update finished.')">Success toast</JdbButton>
          <JdbButton variant="secondary" @click="toast.error('Could not reach the engine.')">Error toast</JdbButton>
        </div>
      </JdbCard>
    </div>

    <JdbModal :open="modalOpen" title="Example modal" @close="modalOpen = false">
      <p style="margin: 0">Modals sit above the snow layer. Press Escape or the backdrop to close.</p>
      <template #footer>
        <JdbButton variant="ghost" @click="modalOpen = false">Cancel</JdbButton>
        <JdbButton @click="modalOpen = false">Done</JdbButton>
      </template>
    </JdbModal>
  </JdbLayout>
</template>
