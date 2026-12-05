<script setup>
import { computed, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { Menu, X } from '@lucide/vue'
import JdbBanner from './JdbBanner.vue'

const props = defineProps({
  title: { type: String, default: '' },
  subtitle: { type: String, default: '' },
  logoSrc: { type: String, default: '' },
  pageTitle: { type: String, default: '' },
  groups: { type: Array, default: () => [] },
  banner: { type: String, default: '' },
  bannerTone: { type: String, default: 'info' },
})

const emit = defineEmits(['banner-close'])

const route = useRoute()
const sidebarOpen = ref(false)

const heading = computed(() => {
  if (props.pageTitle) return props.pageTitle
  for (const group of props.groups) {
    const match = group.items?.find((item) => isActive(item))
    if (match) return match.label
  }
  return props.title
})

function isActive(item) {
  if (typeof item.match === 'function') return item.match(route.path)
  return route.path === item.to
}

function closeSidebar() {
  sidebarOpen.value = false
}
</script>

<template>
  <div class="jdb-layout jdb-canvas">
    <div v-if="sidebarOpen" class="jdb-backdrop" @click="closeSidebar" />

    <aside class="jdb-sidebar" :class="{ 'jdb-sidebar-open': sidebarOpen }">
      <div class="jdb-brand">
        <img v-if="logoSrc" :src="logoSrc" alt="" />
        <div style="min-width: 0; flex: 1">
          <div class="jdb-brand-title">{{ title }}</div>
          <div v-if="subtitle" class="jdb-brand-sub">{{ subtitle }}</div>
        </div>
        <button type="button" class="jdb-icon-btn jdb-hide-desktop" aria-label="Close menu" @click="closeSidebar">
          <X :size="20" />
        </button>
      </div>

      <nav class="jdb-nav">
        <div v-for="group in groups" :key="group.label">
          <p class="jdb-nav-label">{{ group.label }}</p>
          <RouterLink
            v-for="item in group.items"
            :key="item.to"
            :to="item.to"
            class="jdb-nav-link"
            :class="{ 'jdb-nav-link-active': isActive(item) }"
            @click="closeSidebar"
          >
            <component :is="item.icon" v-if="item.icon" :size="16" />
            <span style="min-width: 0; flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap">{{ item.label }}</span>
            <span v-if="item.badge" class="jdb-nav-count">{{ item.badge }}</span>
          </RouterLink>
        </div>
      </nav>

      <div class="jdb-sidebar-foot">
        <slot name="footer" />
      </div>
    </aside>

    <div class="jdb-main">
      <header class="jdb-topbar">
        <button type="button" class="jdb-icon-btn" aria-label="Open menu" @click="sidebarOpen = true">
          <Menu :size="20" />
        </button>
        <span class="jdb-page-title">{{ heading }}</span>
      </header>
      <main class="jdb-content">
        <JdbBanner v-if="banner" :tone="bannerTone" :message="banner" @close="emit('banner-close')" />
        <slot />
      </main>
    </div>
  </div>
</template>

<style scoped>
@media (min-width: 1024px) {
  .jdb-hide-desktop {
    display: none;
  }
}
</style>
