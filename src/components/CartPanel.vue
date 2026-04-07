<template>
  <div class="cart-panel">
    <div class="cart-header">
      <h2 class="cart-title">
        <span>目前訂單</span>
        <span v-if="totalQty > 0" class="cart-count">{{ totalQty }}</span>
      </h2>
    </div>

    <!-- 桌號 -->
    <div class="field-group">
      <label class="field-label">桌號 / 姓名</label>
      <input
        v-model="tableNumber"
        type="text"
        class="field-input"
        placeholder="例：A3、王小明、外帶"
      />
    </div>

    <!-- 空購物車 -->
    <div v-if="isEmpty" class="cart-empty">
      <span class="empty-icon">🛒</span>
      <p>從左側選擇餐點</p>
    </div>

    <!-- 購物車品項 -->
    <div v-else class="cart-items">
      <div
        v-for="item in cart"
        :key="item.id"
        class="cart-item fade-in"
      >
        <span class="cart-emoji">{{ item.emoji }}</span>
        <div class="item-info">
          <p class="item-name">{{ item.name }}</p>
          <p class="item-sub">單價 ${{ item.price }}</p>
        </div>
        <div class="qty-control">
          <button class="qty-btn" @click="changeQty(item.id, -1)">－</button>
          <span class="qty-num">{{ item.qty }}</span>
          <button class="qty-btn" @click="changeQty(item.id, +1)">＋</button>
        </div>
        <span class="item-total">${{ item.price * item.qty }}</span>
      </div>
    </div>

    <!-- 備註 -->
    <div v-if="!isEmpty" class="field-group">
      <label class="field-label">備註</label>
      <textarea
        v-model="note"
        class="field-input"
        placeholder="例：不加辣、少油..."
        rows="2"
        style="resize:vertical"
      ></textarea>
    </div>

    <!-- 合計 & 送出 -->
    <div class="cart-footer" v-if="!isEmpty">
      <div class="total-row">
        <span class="total-label">合計金額</span>
        <span class="total-amount">${{ totalAmount }}</span>
      </div>
      <button
        class="btn-order"
        :disabled="isEmpty || !tableNumber.trim() || submitting"
        @click="$emit('submit')"
      >
        <span v-if="submitting">送出中...</span>
        <span v-else>送出訂單 →</span>
      </button>
      <p v-if="!tableNumber.trim()" class="hint-text">請先填入桌號</p>
    </div>
  </div>
</template>

<script setup>
import { useCart } from '../composables/useCart.js'

const props = defineProps({ submitting: Boolean })
defineEmits(['submit'])

const { cart, tableNumber, note, totalQty, totalAmount, isEmpty, changeQty } = useCart()
</script>

<style scoped>
.cart-panel {
  background: var(--warm-white);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  position: sticky;
  top: 72px;
  max-height: calc(100vh - 80px);
  overflow-y: auto;
}

.cart-header { display: flex; align-items: center; justify-content: space-between; }

.cart-title {
  font-family: var(--font-serif);
  font-size: 16px;
  font-weight: 600;
  color: var(--ink);
  display: flex;
  align-items: center;
  gap: 8px;
}

.cart-count {
  background: var(--accent);
  color: white;
  font-size: 12px;
  font-family: var(--font-sans);
  font-weight: 500;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.field-label {
  display: block;
  font-size: 12px;
  color: var(--ink-muted);
  margin-bottom: 6px;
  letter-spacing: 0.03em;
}

.field-input {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius);
  font-size: 14px;
  background: var(--warm-white);
  color: var(--ink);
}

.cart-empty {
  text-align: center;
  padding: 2rem 0;
  color: var(--ink-muted);
}

.empty-icon { font-size: 32px; display: block; margin-bottom: 8px; }

.cart-items { display: flex; flex-direction: column; gap: 6px; }

.cart-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
  background: var(--paper);
  border-radius: var(--radius);
}

.cart-emoji { font-size: 20px; flex-shrink: 0; }

.item-info { flex: 1; min-width: 0; }

.item-name {
  font-size: 13px;
  font-weight: 500;
  color: var(--ink);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.item-sub { font-size: 11px; color: var(--ink-muted); margin-top: 1px; }

.qty-control { display: flex; align-items: center; gap: 4px; flex-shrink: 0; }

.qty-btn {
  width: 22px;
  height: 22px;
  border-radius: 4px;
  background: var(--ink);
  color: var(--cream);
  font-size: 13px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.qty-btn:hover { background: var(--accent); }

.qty-num {
  font-size: 13px;
  font-weight: 600;
  min-width: 16px;
  text-align: center;
  color: var(--ink);
}

.item-total {
  font-size: 13px;
  font-weight: 600;
  color: var(--accent);
  min-width: 40px;
  text-align: right;
}

.cart-footer { display: flex; flex-direction: column; gap: 10px; }

.total-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  border-top: 1px dashed var(--border-strong);
}

.total-label { font-size: 14px; color: var(--ink-muted); }

.total-amount {
  font-family: var(--font-serif);
  font-size: 22px;
  font-weight: 700;
  color: var(--accent);
}

.btn-order {
  width: 100%;
  padding: 12px;
  background: var(--ink);
  color: var(--cream);
  border-radius: var(--radius);
  font-size: 15px;
  font-weight: 500;
  letter-spacing: 0.05em;
  transition: all 0.2s;
}

.btn-order:hover:not(:disabled) { background: var(--accent); }
.btn-order:disabled { opacity: 0.4; cursor: not-allowed; }

.hint-text { font-size: 12px; color: var(--ink-muted); text-align: center; }
</style>
