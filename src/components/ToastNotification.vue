<template>
  <teleport to="body">
    <transition name="toast">
      <div v-if="visible" class="toast" :class="`toast-${type}`">
        <span class="toast-icon">{{ icons[type] }}</span>
        <span>{{ message }}</span>
      </div>
    </transition>
  </teleport>
</template>

<script setup>
import { ref } from 'vue'

const visible = ref(false)
const message = ref('')
const type = ref('info')   // 'info' | 'success' | 'error'

const icons = { info: 'ℹ️', success: '✅', error: '❌' }

let timer = null

function show(msg, t = 'info', duration = 2200) {
  message.value = msg
  type.value = t
  visible.value = true
  clearTimeout(timer)
  timer = setTimeout(() => { visible.value = false }, duration)
}

defineExpose({ show })
</script>

<style scoped>
.toast {
  position: fixed;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  border-radius: var(--radius-lg);
  font-size: 14px;
  font-weight: 500;
  box-shadow: var(--shadow-lg);
  z-index: 9999;
  white-space: nowrap;
  pointer-events: none;
}

.toast-info    { background: var(--ink); color: var(--cream); }
.toast-success { background: var(--green); color: white; }
.toast-error   { background: var(--accent); color: white; }

.toast-icon { font-size: 16px; }

.toast-enter-active { transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1); }
.toast-leave-active { transition: all 0.2s ease; }
.toast-enter-from   { opacity: 0; transform: translateX(-50%) translateY(16px); }
.toast-leave-to     { opacity: 0; transform: translateX(-50%) translateY(8px); }
</style>
