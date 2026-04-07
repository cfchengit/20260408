// ====================================================
// useCart.js - 購物車狀態管理（全域共享）
// ====================================================
import { ref, computed } from 'vue'

const cart = ref([])   // [{ id, name, emoji, price, qty, category }]
const tableNumber = ref('')
const note = ref('')

export function useCart() {
  // 加入購物車
  function addItem(item) {
    const existing = cart.value.find(c => c.id === item.id)
    if (existing) {
      existing.qty++
    } else {
      cart.value.push({ ...item, qty: 1 })
    }
  }

  // 增減數量
  function changeQty(id, delta) {
    const item = cart.value.find(c => c.id === id)
    if (!item) return
    item.qty += delta
    if (item.qty <= 0) removeItem(id)
  }

  // 移除品項
  function removeItem(id) {
    cart.value = cart.value.filter(c => c.id !== id)
  }

  // 清空
  function clearCart() {
    cart.value = []
    tableNumber.value = ''
    note.value = ''
  }

  // 計算屬性
  const totalQty = computed(() => cart.value.reduce((s, c) => s + c.qty, 0))
  const totalAmount = computed(() => cart.value.reduce((s, c) => s + c.price * c.qty, 0))
  const isEmpty = computed(() => cart.value.length === 0)

  // 整理成訂單格式送 API
  const orderItems = computed(() =>
    cart.value.map(c => ({
      name: c.name,
      qty: c.qty,
      price: c.price,
      subtotal: c.price * c.qty,
    }))
  )

  return {
    cart,
    tableNumber,
    note,
    totalQty,
    totalAmount,
    isEmpty,
    orderItems,
    addItem,
    changeQty,
    removeItem,
    clearCart,
  }
}
