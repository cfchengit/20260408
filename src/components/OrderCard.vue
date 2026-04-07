<template>
  <div class="order-card fade-in" :class="`card-${status}`">
    <div class="card-head">
      <span class="table-badge">桌 {{ order.tableNumber }}</span>
      <span class="order-time">{{ formatTime(order.createdAt) }}</span>
    </div>
    <div class="order-items">
      <div v-for="item in parsedItems" :key="item.name" class="order-item">
        <span class="item-qty">× {{ item.qty }}</span>
        <span class="item-name">{{ item.name }}</span>
        <span class="item-price">${{ item.subtotal || item.price * item.qty }}</span>
      </div>
    </div>
    <div v-if="order.note" class="order-note">📝 {{ order.note }}</div>
    <div class="card-footer">
      <span class="order-total">${{ order.totalAmount }}</span>
      <button
        v-if="status !== 'done'"
        class="btn-action"
        :class="`action-${status}`"
        @click="$emit('action')"
      >
        {{ status === 'pending' ? '🍳 開始製作' : '✅ 完成出餐' }}
      </button>
      <span v-else class="done-label">已完成</span>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  order: { type: Object, required: true },
  status: { type: String, default: 'pending' },
})
defineEmits(['action'])

function parsedItems() {
  try {
    const raw = props.order.items
    return typeof raw === 'string' ? JSON.parse(raw) : raw
  } catch {
    return []
  }
}

function formatTime(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  const h = String(d.getHours()).padStart(2, '0')
  const m = String(d.getMinutes()).padStart(2, '0')
  return `${h}:${m}`
}
</script>

<style scoped>
.order-card {
  background: var(--warm-white);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.card-pending { border-left: 3px solid var(--accent); }
.card-cooking { border-left: 3px solid var(--gold); }
.card-done    { border-left: 3px solid var(--green); opacity: 0.75; }

.card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.table-badge {
  font-family: var(--font-serif);
  font-size: 15px;
  font-weight: 700;
  color: var(--ink);
}

.order-time { font-size: 12px; color: var(--ink-muted); }

.order-items { display: flex; flex-direction: column; gap: 4px; }

.order-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
}

.item-qty {
  color: var(--accent);
  font-weight: 600;
  min-width: 28px;
}

.item-name { flex: 1; color: var(--ink); }

.item-price { color: var(--ink-muted); font-size: 12px; }

.order-note {
  font-size: 12px;
  color: var(--ink-muted);
  background: var(--gold-light);
  padding: 4px 8px;
  border-radius: var(--radius);
}

.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 6px;
  border-top: 1px dashed var(--border);
}

.order-total {
  font-family: var(--font-serif);
  font-size: 16px;
  font-weight: 700;
  color: var(--accent);
}

.btn-action {
  padding: 5px 12px;
  border-radius: var(--radius);
  font-size: 12px;
  font-weight: 500;
}

.action-pending { background: var(--accent); color: white; }
.action-pending:hover { background: var(--accent-dark); }
.action-cooking { background: var(--green); color: white; }
.action-cooking:hover { background: #1e5238; }

.done-label {
  font-size: 12px;
  color: var(--green);
  font-weight: 500;
}
</style>
