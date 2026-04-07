// ====================================================
// useGoogleSheets.js
// 與 Google Apps Script Web API 溝通的核心模組
//
// 設定方式：
//  1. 複製 google-apps-script/Code.gs 到你的 Apps Script 專案
//  2. 部署為 Web App（任何人可存取）
//  3. 將部署 URL 貼到下方 APPS_SCRIPT_URL
// ====================================================

import { ref } from 'vue'

// ⚠️ 請替換成你自己的 Apps Script 部署 URL
const APPS_SCRIPT_URL = import.meta.env.VITE_APPS_SCRIPT_URL || 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec'

export function useGoogleSheets() {
  const loading = ref(false)
  const error = ref(null)

  // 通用 GET 請求
  async function apiGet(action, params = {}) {
    loading.value = true
    error.value = null
    try {
      const query = new URLSearchParams({ action, ...params }).toString()
      const res = await fetch(`${APPS_SCRIPT_URL}?${query}`)
      const data = await res.json()
      if (!data.success) throw new Error(data.error || '未知錯誤')
      return data.data
    } catch (e) {
      error.value = e.message
      throw e
    } finally {
      loading.value = false
    }
  }

  // 通用 POST 請求
  async function apiPost(action, body = {}) {
    loading.value = true
    error.value = null
    try {
      const res = await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        // Apps Script 只支援 text/plain，用 JSON 字串傳送
        body: JSON.stringify({ action, ...body }),
      })
      const data = await res.json()
      if (!data.success) throw new Error(data.error || '未知錯誤')
      return data.data
    } catch (e) {
      error.value = e.message
      throw e
    } finally {
      loading.value = false
    }
  }

  // ── 菜單相關 ──────────────────────────────────────

  // 取得全部菜單
  async function fetchMenu() {
    return await apiGet('getMenu')
  }

  // ── 訂單相關 ──────────────────────────────────────

  // 送出新訂單
  async function submitOrder({ tableNumber, items, totalAmount, note }) {
    return await apiPost('submitOrder', {
      tableNumber,
      items: JSON.stringify(items), // [{ name, qty, price }]
      totalAmount,
      note,
    })
  }

  // 取得訂單列表（廚房/管理端用）
  async function fetchOrders(status = 'all') {
    return await apiGet('getOrders', { status })
  }

  // 更新訂單狀態
  async function updateOrderStatus(orderId, status) {
    return await apiPost('updateOrderStatus', { orderId, status })
  }

  return {
    loading,
    error,
    fetchMenu,
    submitOrder,
    fetchOrders,
    updateOrderStatus,
  }
}
