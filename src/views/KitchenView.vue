<template>
  <div class="kitchen-page">
    <ToastNotification ref="toast" />

    <div class="page-header">
      <div>
        <h1 class="page-title">👨‍🍳 廚房看板</h1>
        <p class="page-sub">自動每 30 秒更新一次</p>
      </div>
      <button class="btn-refresh" @click="loadOrders" :disabled="loading">
        {{ loading ? '更新中...' : '🔄 立即更新' }}
      </button>
    </div>

    <!-- 統計 -->
    <div class="stats-bar">
      <div class="stat-card">
        <p class="stat-num">{{ pendingOrders.length }}</p>
        <p class="stat-label">待處理</p>
      </div>
      <div class="stat-card">
        <p class="stat-num cooking">{{ cookingOrders.length }}</p>
        <p class="stat-label">製作中</p>
      </div>
      <div class="stat-card">
        <p class="stat-num done">{{ doneOrders.length }}</p>
        <p class="stat-label">已完成</p>
      </div>
    </div>

    <!-- 訂單看板 -->
    <div class="kanban">
      <!-- 待處理 -->
      <div class="kanban-col">
        <div class="col-header pending">
          <span class="col-dot"></span>
          <span>待處理</span>
          <span class="col-count">{{ pendingOrders.length }}</span>
        </div>
        <div class="order-list">
          <OrderCard
            v-for="order in pendingOrders"
            :key="order.id"
            :order="order"
            status="pending"
            @action="updateStatus(order.id, 'cooking')"
          />
          <p v-if="!pendingOrders.length" class="empty-col">目前沒有待處理訂單</p>
        </div>
      </div>

      <!-- 製作中 -->
      <div class="kanban-col">
        <div class="col-header cooking">
          <span class="col-dot"></span>
          <span>製作中</span>
          <span class="col-count">{{ cookingOrders.length }}</span>
        </div>
        <div class="order-list">
          <OrderCard
            v-for="order in cookingOrders"
            :key="order.id"
            :order="order"
            status="cooking"
            @action="updateStatus(order.id, 'done')"
          />
          <p v-if="!cookingOrders.length" class="empty-col">目前沒有製作中訂單</p>
        </div>
      </div>

      <!-- 已完成 -->
      <div class="kanban-col">
        <div class="col-header done">
          <span class="col-dot"></span>
          <span>已完成</span>
          <span class="col-count">{{ doneOrders.length }}</span>
        </div>
        <div class="order-list">
          <OrderCard
            v-for="order in doneOrders"
            :key="order.id"
            :order="order"
            status="done"
          />
          <p v-if="!doneOrders.length" class="empty-col">尚無完成訂單</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import ToastNotification from '../components/ToastNotification.vue'
import OrderCard from '../components/OrderCard.vue'
import { useGoogleSheets } from '../composables/useGoogleSheets.js'
import { DEMO_ORDERS } from '../composables/useDemoData.js'

const toast = ref(null)
const { fetchOrders, updateOrderStatus, loading } = useGoogleSheets()

const orders = ref([])
const isDemo = ref(false)

const pendingOrders = computed(() => orders.value.filter(o => o.status === 'pending'))
const cookingOrders = computed(() => orders.value.filter(o => o.status === 'cooking'))
const doneOrders    = computed(() => orders.value.filter(o => o.status === 'done'))

async function loadOrders() {
  try {
    orders.value = await fetchOrders()
  } catch {
    orders.value = DEMO_ORDERS
    isDemo.value = true
  }
}

async function updateStatus(orderId, newStatus) {
  if (!isDemo.value) {
    try {
      await updateOrderStatus(orderId, newStatus)
    } catch {
      toast.value.show('更新失敗，請重試', 'error')
      return
    }
  }
  // 本地更新（不需重新載入）
  const order = orders.value.find(o => o.id === orderId)
  if (order) order.status = newStatus
  toast.value.show(newStatus === 'cooking' ? '開始製作！' : '訂單完成！', 'success')
}

// 自動更新
let timer = null
onMounted(() => {
  loadOrders()
  timer = setInterval(loadOrders, 30000)
})
onUnmounted(() => clearInterval(timer))
</script>

<style scoped>
.kitchen-page {
  max-width: 1100px;
  margin: 0 auto;
  padding: 1.25rem;
}

.page-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 1.25rem;
}

.page-title {
  font-family: var(--font-serif);
  font-size: 22px;
  font-weight: 700;
  color: var(--ink);
}

.page-sub { font-size: 12px; color: var(--ink-muted); margin-top: 3px; }

.btn-refresh {
  padding: 8px 18px;
  background: var(--ink);
  color: var(--cream);
  border-radius: var(--radius);
  font-size: 13px;
}

.btn-refresh:hover:not(:disabled) { background: var(--accent); }
.btn-refresh:disabled { opacity: 0.5; cursor: not-allowed; }

/* 統計列 */
.stats-bar {
  display: flex;
  gap: 12px;
  margin-bottom: 1.25rem;
}

.stat-card {
  flex: 1;
  background: var(--warm-white);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 1rem;
  text-align: center;
}

.stat-num {
  font-family: var(--font-serif);
  font-size: 28px;
  font-weight: 700;
  color: var(--ink);
  line-height: 1;
}

.stat-num.cooking { color: var(--gold); }
.stat-num.done    { color: var(--green); }

.stat-label { font-size: 12px; color: var(--ink-muted); margin-top: 4px; }

/* 看板 */
.kanban {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  align-items: start;
}

.kanban-col {
  background: var(--paper);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.col-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  font-size: 13px;
  font-weight: 500;
  color: var(--ink);
}

.col-header.pending  { background: var(--accent-light); }
.col-header.cooking  { background: var(--gold-light); }
.col-header.done     { background: var(--green-light); }

.col-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.col-header.pending .col-dot  { background: var(--accent); }
.col-header.cooking .col-dot  { background: var(--gold); }
.col-header.done .col-dot     { background: var(--green); }

.col-count {
  margin-left: auto;
  font-size: 11px;
  background: rgba(42,31,20,0.12);
  padding: 1px 7px;
  border-radius: 99px;
}

.order-list {
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-height: 100px;
}

.empty-col {
  font-size: 12px;
  color: var(--ink-muted);
  text-align: center;
  padding: 1.5rem 0;
}

@media (max-width: 700px) {
  .kanban { grid-template-columns: 1fr; }
}
</style>
