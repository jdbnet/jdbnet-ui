# @jdbnet/ui

Shared Vue 3 interface for JDB-NET apps. Mint accent `#1ebe8a`, IBM Plex Sans, and a light or dark glass surface.

<p align="center">
  <img src="img/screenshots/tour.webp" alt="A tour of the @jdbnet/ui playground: dark theme, modal, toasts and light theme" />
</p>

## Screenshots

Click any screenshot to see it full size. All data shown is made up. These are from the [playground](#playground).

<table>
  <tr>
    <td width="50%" align="center">
      <a href="img/screenshots/playground.png"><img src="img/screenshots/playground.png" alt="Playground, dark" /></a>
      <br /><sub>Playground, dark</sub>
    </td>
    <td width="50%" align="center">
      <a href="img/screenshots/modal.png"><img src="img/screenshots/modal.png" alt="JdbModal" /></a>
      <br /><sub>JdbModal</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <a href="img/screenshots/toasts.png"><img src="img/screenshots/toasts.png" alt="Toasts" /></a>
      <br /><sub>Toasts</sub>
    </td>
    <td width="50%" align="center">
      <a href="img/screenshots/light.png"><img src="img/screenshots/light.png" alt="Light theme" /></a>
      <br /><sub>Light theme</sub>
    </td>
  </tr>
</table>

## Install

```bash
npm install @jdbnet/ui vue @lucide/vue
```

`vue-router` is only required if you use `JdbLayout`. Icons come from `@lucide/vue` and are passed into the layout as components.

## Plugin

```js
import { createApp } from 'vue'
import { JdbnetUI } from '@jdbnet/ui'

createApp(App).use(JdbnetUI).mount('#app')
```

`app.use(JdbnetUI)` loads the design tokens, registers the components, applies the saved theme, and mounts the toast stack. From 1 to 31 December (local time) it also mounts a canvas of slow snowflakes. The canvas uses `pointer-events: none`, sits under modals and toasts, stays off when `prefers-reduced-motion: reduce` is set, and pauses while the tab is hidden.

Turn the snow off for an app:

```js
app.use(JdbnetUI, { snow: false })
```

Or in the browser, for that user only:

```js
localStorage.setItem('jdbnet-ui:snow', 'off')
```

Reload after changing `localStorage`. Any other value, or removing the key, restores the December default.

## Theme

`useTheme()` supports `light`, `dark` and `system`. The choice is stored in `localStorage` under `jdbnet-ui:theme` and applied by toggling `html.dark`, which switches the colour tokens.

```js
import { useTheme } from '@jdbnet/ui'

const { mode, resolved, setMode } = useTheme()
setMode('dark')
```

`resolved` is `light` or `dark` after the system preference is taken into account.

## Toasts

`useToast()` pushes a short message into the stack the plugin mounts. Tones are `info`, `success` and `error`. The default stays for 4 seconds. Pass `duration: 0` to keep it until dismissed.

```js
import { useToast } from '@jdbnet/ui'

const toast = useToast()
toast.success('Saved.')
toast.error('Could not save.', { duration: 0 })
```

`JdbBanner` is the in-page banner, separate from toasts.

## Components

| Component | Role |
| --- | --- |
| `JdbLayout` | Sidebar, grouped nav, mobile drawer, banner and page slot |
| `JdbCard` | Glass panel |
| `JdbButton` | `primary`, `secondary`, `ghost`, `danger` |
| `JdbInput` | Text field, `v-model` |
| `JdbSelect` | Select, `options` as `{ value, label }`, `v-model` |
| `JdbTable` | `columns` as `{ key, label }`, `rows` as objects |
| `JdbBadge` | `running`, `stopped`, `warn`, `error`, `neutral` |
| `JdbBanner` | Page banner, `info` or `error` |
| `JdbModal` | Dialog above the snow, Escape and backdrop close it |
| `JdbToast` | One toast. Prefer `useToast()` so the plugin places it |
| `JdbSnow` | The December snow canvas. The plugin mounts it for you; exported, not globally registered |

`JdbLayout` nav items look like `{ to, label, icon, match, badge }`. `icon` is a component from `@lucide/vue`. `match` is an optional `(path) => boolean`. The `footer` slot is the bottom of the sidebar.

You can import a component directly instead of relying on global registration.

## Playground

```bash
npm install
npm run dev
```

The playground lists every component and switches light, dark and system mode with `useTheme()`.
