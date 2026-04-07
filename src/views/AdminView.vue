<template>
  <div class="admin-page">
    <div class="page-header">
      <h1 class="page-title">📊 管理後台</h1>
    </div>

    <!-- 今日統計 -->
    <div class="stats-grid">
      <div class="stat-card">
        <p class="stat-label">今日訂單數</p>
        <p class="stat-val">{{ todayOrders }}</p>
      </div>
      <div class="stat-card">
        <p class="stat-label">今日營業額</p>
        <p class="stat-val accent">${{ todayRevenue.toLocaleString() }}</p>
      </div>
      <div class="stat-card">
        <p class="stat-label">平均客單價</p>
        <p class="stat-val">${{ avgOrder }}</p>
      </div>
      <div class="stat-card">
        <p class="stat-label">完成率</p>
        <p class="stat-val">{{ doneRate }}%</p>
      </div>
    </div>

    <div class="admin-layout">
      <!-- 熱銷排行 -->
      <div class="panel">
        <h2 class="panel-title">🏆 熱銷排行</h2>
        <div class="rank-list">
          <div v-for="(item, idx) in topItems" :key="item.name" class="rank-item">
            <span class="rank-num" :class="{ gold: idx===0, silver: idx===1, bronze: idx===2 }">
              {{ idx + 1 }}
            </span>
            <span class="rank-name">{{ item.name }}</span>
            <div class="rank-bar-wrap">
              <div
                class="rank-bar"
                :style="{ width: (item.qty / topItems[0].qty * 100) + '%' }"
              ></div>
            </div>
            <span class="rank-qty">{{ item.qty }} 份</span>
          </div>
        </div>
      </div>

      <!-- 訂單記錄 -->
      <div class="panel">
        <div class="panel-head">
          <h2 class="panel-title">📋 訂單記錄</h2>
          <select v-model="statusFilter" class="filter-select">
            <option value="all">全部狀態</option>
            <option value="pending">待處理</option>
            <option value="cooking">製作中</option>
            <option value="done">已完成</option>
          </select>
        </div>
        <div class="order-table-wrap">
          <table class="order-table">
            <thead>
              <tr>
                <th>桌號</th>
                <th>品項</th>
                <th>金額</th>
                <th>狀態</th>
                <th>時間</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="order in filteredOrders" :key="order.id">
                <td class="td-table">{{ order.tableNumber }}</td>
                <td class="td-items">{{ summarizeItems(order.items) }}</td>
                <td class="td-amount">${{ order.totalAmount }}</td>
                <td>
                  <span class="status-badge" :class="`badge-${order.status}`">
                    {{ statusLabel[order.status] }}
                  </span>
                </td>
                <td class="td-time">{{ formatTime(order.createdAt) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useGoogleSheets } from '../composables/useGoogleSheets.js'
import { DEMO_ORDERS } from '../composables/useDemoData.js'

const { fetchOrders } = useGoogleSheets()
const orders = ref([])
const statusFilter = ref('all')

const statusLabel = { pending: '待處理', cooking: '製作中', done: '已完成' }

// 統計
const todayOrders  = computed(() => orders.value.length)
const todayRevenue = computed(() => orders.value.reduce((s, o) => s + Number(o.totalAmount), 0))
const avgOrder     = computed(() => todayOrders.value ? Math.round(todayRevenue.value / todayOrders.value) : 0)
const doneRate     = computed(() => {
  if (!todayOrders.value) return 0
  return Math.round(orders.value.filter(o => o.status === 'done').length / todayOrders.value * 100)
})

// 熱銷排行
const topItems = computed(() => {
  const map = {}
  orders.value.forEach(o => {
    try {
      const items = typeof o.items === 'string' ? JSON.parse(o.items) : o.items
      items.forEach(item => {
        map[item.name] = (map[item.name] || 0) + item.qty
      })
    } catch {}
  })
  return Object.entries(map)
    .map(([name, qty]) => ({ name, qty }))
    .sort((a, b) => b.qty - a.qty)
    .slice(0, 8)
})

// 篩選訂單
const filteredOrders = computed(() =>
  statusFilter.value === 'all'
    ? orders.value
    : orders.value.filter(o => o.status === statusFilter.value)
)

function summarizeItems(items) {
  try {
    const arr = typeof items === 'string' ? JSON.parse(items) : items
    return arr.map(i => `${i.name}×${i.qty}`).join('、')
  } catch { return '' }
}

function formatTime(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  return `${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`
}

async function loadOrders() {
  try {
    orders.value = await fetchOrders('all')
  } catch {
    orders.value = DEMO_ORDERS
  }
}

onMounted(loadOrders)
</script>

<style scoped>
.admin-page {
  max-width: 1100px;
  margin: 0 auto;
  padding: 1.25rem;
}

.page-title {
  font-family: var(--font-serif);
  font-size: 22px;
  font-weight: 700;
  color: var(--ink);
  margin-bottom: 1.25rem;
}

/* 統計 */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  margin-bottom: 1.25rem;
}

.stat-card {
  background: var(--warm-white);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 1.1rem 1.25rem;
}

.stat-label { font-size: 12px; color: var(--ink-muted); margin-bottom: 8px; }

.stat-val {
  font-family: var(--font-serif);
  font-size: 26px;
  font-weight: 700;
  color: var(--ink);
}

.stat-val.accent { color: var(--accent); }

/* 佈局 */
.admin-layout {
  display: grid;
  grid-template-columns: 340px 1fr;
  gap: 1rem;
  align-items: start;
}

.panel {
  background: var(--warm-white);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 1.25rem;
}

.panel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
}

.panel-title {
  font-family: var(--font-serif);
  font-size: 16px;
  font-weight: 600;
  color: var(--ink);
  margin-bottom: 1rem;
}

.panel-head .panel-title { margin-bottom: 0; }

/* 熱銷排行 */
.rank-list { display: flex; flex-direction: column; gap: 10px; }

.rank-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
}

.rank-num {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--paper);
  color: var(--ink-muted);
  font-size: 12px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.rank-num.gold   { background: var(--gold-light); color: var(--gold); }
.rank-num.silver { background: #e8e8e8; color: #666; }
.rank-num.bronze { background: #f0e0d0; color: #996633; }

.rank-name { min-width: 70px; color: var(--ink); }

.rank-bar-wrap {
  flex: 1;
  height: 6px;
  background: var(--paper);
  border-radius: 3px;
  overflow: hidden;
}

.rank-bar {
  height: 100%;
  background: var(--accent);
  border-radius: 3px;
  transition: width 0.6s ease;
}

.rank-qty { color: var(--ink-muted); font-size: 12px; min-width: 36px; text-align: right; }

/* 篩選 */
.filter-select {
  padding: 5px 10px;
  font-size: 13px;
  border-radius: var(--radius);
}

/* 表格 */
.order-table-wrap { overflow-x: auto; }

.order-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}

.order-table th {
  text-align: left;
  padding: 8px 10px;
  color: var(--ink-muted);
  font-weight: 500;
  border-bottom: 1px solid var(--border-strong);
  font-size: 12px;
}

.order-table td {
  padding: 9px 10px;
  border-bottom: 1px solid var(--border);
  color: var(--ink);
  vertical-align: middle;
}

.td-table { font-family: var(--font-serif); font-weight: 600; }
.td-items { color: var(--ink-light); max-width: 200px; }
.td-amount { font-weight: 600; color: var(--accent); }
.td-time { color: var(--ink-muted); }

.status-badge {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 99px;
  font-size: 11px;
  font-weight: 500;
}

.badge-pending { background: var(--accent-light); color: var(--accent); }
.badge-cooking { background: var(--gold-light); color: var(--gold); }
.badge-done    { background: var(--green-light); color: var(--green); }

@media (max-width: 800px) {
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
  .admin-layout { grid-template-columns: 1fr; }
}
</style>
