<template>
  <div class="menu-card" :class="{ 'in-cart': inCartQty > 0 }" @click="$emit('add', item)">
    <div class="card-top">
      <span class="item-emoji">{{ item.emoji }}</span>
      <div class="tags">
        <span v-if="item.tag" class="stamp stamp-red">{{ item.tag }}</span>
      </div>
    </div>
    <div class="card-body">
      <p class="item-name">{{ item.name }}</p>
      <p class="item-desc">{{ item.desc }}</p>
    </div>
    <div class="card-footer">
      <span class="item-price">
        <span class="price-symbol">$</span>{{ item.price }}
      </span>
      <div class="add-area" v-if="inCartQty === 0">
        <button class="btn-add">＋ 加入</button>
      </div>
      <div class="qty-control" v-else @click.stop>
        <button class="qty-btn" @click="$emit('decrease', item.id)">－</button>
        <span class="qty-num">{{ inCartQty }}</span>
        <button class="qty-btn" @click="$emit('add', item)">＋</button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  item: { type: Object, required: true },
  inCartQty: { type: Number, default: 0 },
})
defineEmits(['add', 'decrease'])
</script>

<style scoped>
.menu-card {
  background: var(--warm-white);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 1rem;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  flex-direction: column;
  gap: 8px;
  animation: fadeIn 0.3s ease both;
}

.menu-card:hover {
  border-color: var(--accent);
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

.menu-card.in-cart {
  border-color: var(--gold);
  background: var(--gold-light);
}

.card-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
}

.item-emoji { font-size: 32px; line-height: 1; }

.card-body { flex: 1; }

.item-name {
  font-family: var(--font-serif);
  font-size: 15px;
  font-weight: 600;
  color: var(--ink);
  margin-bottom: 4px;
}

.item-desc {
  font-size: 12px;
  color: var(--ink-muted);
  line-height: 1.5;
}

.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 4px;
}

.item-price {
  font-family: var(--font-serif);
  font-size: 18px;
  font-weight: 700;
  color: var(--accent);
}

.price-symbol { font-size: 13px; font-weight: 400; }

.btn-add {
  padding: 5px 12px;
  background: var(--accent);
  color: white;
  border-radius: var(--radius);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.03em;
}

.btn-add:hover { background: var(--accent-dark); }

.qty-control {
  display: flex;
  align-items: center;
  gap: 6px;
}

.qty-btn {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: var(--ink);
  color: var(--cream);
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.qty-btn:hover { background: var(--accent); }

.qty-num {
  font-size: 15px;
  font-weight: 600;
  color: var(--ink);
  min-width: 18px;
  text-align: center;
}
</style>
