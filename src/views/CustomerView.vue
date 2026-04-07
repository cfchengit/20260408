<template>
  <div class="customer-page">
    <ToastNotification ref="toast" />

    <!-- 成功送出畫面 -->
    <div v-if="orderSuccess" class="success-screen slide-up">
      <div class="success-card">
        <div class="success-icon">🎉</div>
        <h2 class="success-title">訂單已送出！</h2>
        <p class="success-sub">桌號：{{ lastOrder.tableNumber }}</p>
        <div class="success-items">
          <div v-for="item in lastOrder.items" :key="item.name" class="success-item">
            <span>{{ item.name }} × {{ item.qty }}</span>
            <span>${{ item.subtotal }}</span>
          </div>
        </div>
        <div class="success-total">
          <span>合計</span>
          <span class="total-num">${{ lastOrder.total }}</span>
        </div>
        <p v-if="lastOrder.note" class="success-note">備註：{{ lastOrder.note }}</p>
        <button class="btn-new-order" @click="resetOrder">繼續點餐</button>
      </div>
    </div>

    <!-- 點餐主畫面 -->
    <div v-else class="order-layout">
      <!-- 左欄：菜單 -->
      <div class="menu-section">
        <!-- API 狀態提示 -->
        <div v-if="isDemo" class="demo-banner">
          <span>⚡</span>
          <span>目前為 <strong>Demo 模式</strong>，設定 Google Sheets API 後可連線真實資料庫</span>
        </div>

        <!-- 分類 Tabs -->
        <div class="category-tabs">
          <button
            v-for="cat in categories"
            :key="cat"
            class="cat-tab"
            :class="{ active: activeCategory === cat }"
            @click="activeCategory = cat"
          >{{ cat }}</button>
        </div>

        <!-- 載入中 -->
        <div v-if="menuLoading" class="loading-grid">
          <div v-for="i in 6" :key="i" class="skeleton-card"></div>
        </div>

        <!-- 菜單格 -->
        <div v-else class="menu-grid">
          <MenuCard
            v-for="item in filteredMenu"
            :key="item.id"
            :item="item"
            :inCartQty="getCartQty(item.id)"
            @add="addItem(item)"
            @decrease="changeQty(item.id, -1)"
          />
        </div>
      </div>

      <!-- 右欄：購物車 -->
      <aside class="cart-section">
        <CartPanel
          :submitting="submitting"
          @submit="submitOrder"
        />
      </aside>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import MenuCard from '../components/MenuCard.vue'
import CartPanel from '../components/CartPanel.vue'
import ToastNotification from '../components/ToastNotification.vue'
import { useCart } from '../composables/useCart.js'
import { useGoogleSheets } from '../composables/useGoogleSheets.js'
import { DEMO_MENU } from '../composables/useDemoData.js'

const toast = ref(null)
const { cart, tableNumber, note, orderItems, totalAmount, addItem, changeQty, clearCart } = useCart()
const { fetchMenu, submitOrder: apiSubmitOrder, loading: menuLoading } = useGoogleSheets()

// 狀態
const menuData = ref([])
const activeCategory = ref('全部')
const submitting = ref(false)
const orderSuccess = ref(false)
const lastOrder = ref(null)
const isDemo = ref(false)

// 分類
const categories = computed(() => {
  const cats = [...new Set(menuData.value.map(i => i.category))]
  return ['全部', ...cats]
})

// 篩選菜單
const filteredMenu = computed(() => {
  if (activeCategory.value === '全部') return menuData.value
  return menuData.value.filter(i => i.category === activeCategory.value)
})

// 取得某品項在購物車的數量
function getCartQty(id) {
  const item = cart.value.find(c => c.id === id)
  return item ? item.qty : 0
}

// 載入菜單
async function loadMenu() {
  try {
    const data = await fetchMenu()
    menuData.value = data
  } catch {
    // 連不到 API，用 Demo 資料
    menuData.value = DEMO_MENU
    isDemo.value = true
  }
}

// 送出訂單
async function submitOrder() {
  if (!tableNumber.value.trim()) {
    toast.value.show('請填入桌號', 'error')
    return
  }

  submitting.value = true
  const orderData = {
    tableNumber: tableNumber.value,
    items: orderItems.value,
    totalAmount: totalAmount.value,
    note: note.value,
  }

  try {
    if (!isDemo.value) {
      await apiSubmitOrder(orderData)
    } else {
      // Demo 模式：假裝成功
      await new Promise(r => setTimeout(r, 600))
    }
    lastOrder.value = { ...orderData, total: totalAmount.value }
    clearCart()
    orderSuccess.value = true
  } catch (e) {
    toast.value.show('送出失敗，請重試', 'error')
  } finally {
    submitting.value = false
  }
}

function resetOrder() {
  orderSuccess.value = false
  lastOrder.value = null
}

onMounted(loadMenu)
</script>

<style scoped>
.customer-page {
  max-width: 1100px;
  margin: 0 auto;
  padding: 1.25rem;
}

.order-layout {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 1.25rem;
  align-items: start;
}

/* Demo 橫幅 */
.demo-banner {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  background: var(--gold-light);
  border: 1px solid var(--gold);
  border-radius: var(--radius);
  font-size: 13px;
  color: var(--ink-light);
  margin-bottom: 1rem;
}

/* 分類 Tabs */
.category-tabs {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 1rem;
}

.cat-tab {
  padding: 6px 16px;
  border: 1px solid var(--border-strong);
  border-radius: 99px;
  font-size: 13px;
  background: var(--warm-white);
  color: var(--ink-light);
  transition: all 0.18s;
}

.cat-tab:hover { border-color: var(--accent); color: var(--accent); }

.cat-tab.active {
  background: var(--ink);
  color: var(--cream);
  border-color: var(--ink);
}

/* 菜單格 */
.menu-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
  gap: 12px;
}

/* 骨架屏 */
.loading-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
  gap: 12px;
}

.skeleton-card {
  height: 180px;
  background: linear-gradient(90deg, var(--paper) 25%, var(--warm-white) 50%, var(--paper) 75%);
  background-size: 200% 100%;
  border-radius: var(--radius-lg);
  animation: shimmer 1.4s infinite;
}

@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

/* 成功畫面 */
.success-screen {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 70vh;
}

.success-card {
  background: var(--warm-white);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 2.5rem;
  max-width: 420px;
  width: 100%;
  text-align: center;
}

.success-icon { font-size: 56px; margin-bottom: 1rem; }

.success-title {
  font-family: var(--font-serif);
  font-size: 22px;
  font-weight: 700;
  color: var(--ink);
  margin-bottom: 6px;
}

.success-sub {
  font-size: 14px;
  color: var(--ink-muted);
  margin-bottom: 1.5rem;
}

.success-items {
  border-top: 1px dashed var(--border-strong);
  border-bottom: 1px dashed var(--border-strong);
  padding: 12px 0;
  margin-bottom: 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  text-align: left;
}

.success-item {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  color: var(--ink-light);
}

.success-total {
  display: flex;
  justify-content: space-between;
  font-size: 15px;
  font-weight: 600;
  color: var(--ink);
  margin-bottom: 8px;
}

.total-num {
  font-family: var(--font-serif);
  font-size: 20px;
  color: var(--accent);
}

.success-note {
  font-size: 13px;
  color: var(--ink-muted);
  margin-bottom: 1.5rem;
  text-align: left;
}

.btn-new-order {
  width: 100%;
  padding: 12px;
  background: var(--ink);
  color: var(--cream);
  border-radius: var(--radius);
  font-size: 15px;
  font-weight: 500;
}

.btn-new-order:hover { background: var(--accent); }

@media (max-width: 700px) {
  .order-layout { grid-template-columns: 1fr; }
  .cart-section { position: static; }
}
</style>
