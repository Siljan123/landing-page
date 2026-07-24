<template>
  <ClientOnly>
    <div ref="dropdownRef" class="color-mode-dropdown" @click.stop>
      <button ref="triggerRef" class="trigger" :title="current.label" @click="toggleOpen">
        <component :is="current.icon" />
      </button>

      <Teleport to="body">
        <div
          v-if="open"
          class="menu"
          :style="{ top: menuPos.top + 'px', left: menuPos.left + 'px' }"
        >
          <button
            v-for="mode in modes"
            :key="mode.value"
            :class="{ active: $colorMode.preference === mode.value }"
            @click="select(mode.value)"
          >
            <component :is="mode.icon" />
            <span>{{ mode.label }}</span>
          </button>
        </div>
      </Teleport>
    </div>

    <template #fallback>
      <div class="trigger" style="width: 32px; height: 32px;" />
    </template>
  </ClientOnly>
</template>

<script setup>
import { h, ref, computed, onMounted, onUnmounted, nextTick } from 'vue'

const IconSystem = () => h('svg', { viewBox: '0 0 24 24', width: 20, height: 20, fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
  h('rect', { x: 2, y: 4, width: 20, height: 14, rx: 2 }),
  h('path', { d: 'M8 21h8M12 17v4' })
])
const IconSun = () => h('svg', { viewBox: '0 0 24 24', width: 20, height: 20, fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
  h('circle', { cx: 12, cy: 12, r: 4 }),
  h('path', { d: 'M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4' })
])
const IconMoon = () => h('svg', { viewBox: '0 0 24 24', width: 20, height: 20, fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
  h('path', { d: 'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z' })
])
const IconSepia = () => h('svg', { viewBox: '0 0 24 24', width: 20, height: 20, fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
  h('path', { d: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15z' }),
  h('path', { d: 'M4 19.5A2.5 2.5 0 0 0 6.5 22H20' })
])
const modes = [
  { value: 'system', label: 'System', icon: IconSystem },
  { value: 'light', label: 'Light', icon: IconSun },
  { value: 'dark', label: 'Dark', icon: IconMoon },
  { value: 'sepia', label: 'Sepia', icon: IconSepia },
]

const colorMode = useColorMode()
const open = ref(false)
const dropdownRef = ref(null)
const triggerRef = ref(null)
const menuPos = ref({ top: 0, left: 0 })

const current = computed(() =>
  modes.find(m => m.value === colorMode.preference) || modes[0]
)

const MENU_WIDTH = 130

function updateMenuPos() {
  if (!triggerRef.value) return
  const rect = triggerRef.value.getBoundingClientRect()
  let left = rect.right - MENU_WIDTH
  // keep menu inside viewport on small screens
  if (left < 8) left = 8
  if (left + MENU_WIDTH > window.innerWidth - 8) {
    left = window.innerWidth - MENU_WIDTH - 8
  }
  menuPos.value = {
    top: rect.bottom + 4,
    left,
  }
}

async function toggleOpen() {
  open.value = !open.value
  if (open.value) {
    await nextTick()
    updateMenuPos()
  }
}

function select(value) {
  colorMode.preference = value
  open.value = false
}

function closeOnOutsideClick(e) {
  if (dropdownRef.value && !dropdownRef.value.contains(e.target)) {
    open.value = false
  }
}

function onScrollOrResize() {
  if (open.value) updateMenuPos()
}

onMounted(() => {
  document.addEventListener('click', closeOnOutsideClick)
  window.addEventListener('resize', onScrollOrResize)
  window.addEventListener('scroll', onScrollOrResize, true)
})
onUnmounted(() => {
  document.removeEventListener('click', closeOnOutsideClick)
  window.removeEventListener('resize', onScrollOrResize)
  window.removeEventListener('scroll', onScrollOrResize, true)
})
</script>

<style>
body {
  background-color: #fff;
  color: rgba(0,0,0,0.8);
}
.dark body {
  background-color: #091a28;
  color: #ebf4f1;
}
.sepia body {
  background-color: #f1e7d0;
  color: #433422;
}

.color-mode-dropdown {
  position: relative;
  display: inline-block;
}
.trigger {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 6px;
  background: rgba(0,0,0,0.05);
  color: inherit;
  cursor: pointer;
  opacity: 0.7;
  transition: opacity 0.15s, background 0.15s;
}
.trigger:hover {
  opacity: 1;
  background: rgba(0,0,0,0.1);
}
.dark .trigger {
  background: rgba(255,255,255,0.08);
}
.dark .trigger:hover {
  background: rgba(255,255,255,0.15);
}

.menu {
  position: fixed;
  min-width: 130px;
  padding: 4px;
  border-radius: 8px;
  background: #fff;
  color: rgba(0,0,0,0.8);
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  z-index: 9999;
}
.dark .menu {
  background: #16273b;
  color: #ebf4f1;
  box-shadow: 0 4px 12px rgba(0,0,0,0.4);
}
.sepia .menu {
  background: #f1e7d0;
  color: #433422;
}

.menu button {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 6px 10px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: inherit;
  font-size: 13px;
  cursor: pointer;
  opacity: 0.7;
}
.menu button:hover {
  opacity: 1;
  background: rgba(0,0,0,0.05);
}
.dark .menu button:hover {
  background: rgba(255,255,255,0.08);
}
.menu button.active {
  opacity: 1;
  font-weight: 600;
  background: rgba(0,0,0,0.08);
}
.dark .menu button.active {
  background: rgba(255,255,255,0.12);
}
</style>