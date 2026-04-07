// ====================================================
// Google Apps Script 後端 API
// 檔名：Code.gs
//
// 部署步驟：
//   1. 開啟 https://script.google.com
//   2. 建立新專案，貼上此程式碼
//   3. 修改下方 SPREADSHEET_ID
//   4. 部署 > 新增部署 > 網頁應用程式
//      - 執行身分：我（你的帳戶）
//      - 存取權限：所有人（包含匿名）
//   5. 複製部署 URL，貼到 Vue 專案的 .env 檔
// ====================================================

const SPREADSHEET_ID = 'YOUR_GOOGLE_SHEET_ID_HERE'

// ── 工具函式 ──────────────────────────────────────────

function getSheet(name) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID)
  let sheet = ss.getSheetByName(name)
  if (!sheet) {
    sheet = ss.insertSheet(name)
    // 自動建立標題列
    if (name === '菜單') {
      sheet.appendRow(['id', 'category', 'emoji', 'name', 'desc', 'price', 'tag', 'available'])
    } else if (name === '訂單') {
      sheet.appendRow(['id', 'tableNumber', 'items', 'totalAmount', 'note', 'status', 'createdAt'])
    }
  }
  return sheet
}

function ok(data) {
  return ContentService
    .createTextOutput(JSON.stringify({ success: true, data }))
    .setMimeType(ContentService.MimeType.JSON)
}

function err(msg) {
  return ContentService
    .createTextOutput(JSON.stringify({ success: false, error: msg }))
    .setMimeType(ContentService.MimeType.JSON)
}

function generateId() {
  return 'ORD' + new Date().getTime().toString().slice(-6)
}

// ── GET 處理器 ──────────────────────────────────────

function doGet(e) {
  const action = e.parameter.action

  try {
    if (action === 'getMenu')   return handleGetMenu()
    if (action === 'getOrders') return handleGetOrders(e.parameter.status)
    return err('Unknown action: ' + action)
  } catch (ex) {
    return err(ex.message)
  }
}

function handleGetMenu() {
  const sheet = getSheet('菜單')
  const rows  = sheet.getDataRange().getValues()
  if (rows.length <= 1) return ok([])

  const headers = rows[0]
  const data = rows.slice(1)
    .filter(r => r[7] !== false && r[7] !== 'FALSE' && r[7] !== 0)  // available
    .map(r => {
      const obj = {}
      headers.forEach((h, i) => obj[h] = r[i])
      obj.price = Number(obj.price)
      return obj
    })
  return ok(data)
}

function handleGetOrders(status) {
  const sheet = getSheet('訂單')
  const rows  = sheet.getDataRange().getValues()
  if (rows.length <= 1) return ok([])

  const headers = rows[0]
  let data = rows.slice(1).map(r => {
    const obj = {}
    headers.forEach((h, i) => obj[h] = r[i])
    obj.totalAmount = Number(obj.totalAmount)
    obj.createdAt   = obj.createdAt instanceof Date ? obj.createdAt.toISOString() : obj.createdAt
    return obj
  })

  if (status && status !== 'all') {
    data = data.filter(o => o.status === status)
  }

  // 最新的在前面
  data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  return ok(data)
}

// ── POST 處理器 ──────────────────────────────────────

function doPost(e) {
  try {
    const body   = JSON.parse(e.postData.contents)
    const action = body.action

    if (action === 'submitOrder')     return handleSubmitOrder(body)
    if (action === 'updateOrderStatus') return handleUpdateOrderStatus(body)
    return err('Unknown action: ' + action)
  } catch (ex) {
    return err(ex.message)
  }
}

function handleSubmitOrder(body) {
  const sheet = getSheet('訂單')
  const id    = generateId()

  sheet.appendRow([
    id,
    body.tableNumber,
    body.items,          // JSON 字串
    Number(body.totalAmount),
    body.note || '',
    'pending',           // 初始狀態
    new Date().toISOString(),
  ])

  return ok({ orderId: id })
}

function handleUpdateOrderStatus(body) {
  const sheet  = getSheet('訂單')
  const rows   = sheet.getDataRange().getValues()
  const headers = rows[0]
  const idIdx  = headers.indexOf('id')
  const stIdx  = headers.indexOf('status')

  for (let i = 1; i < rows.length; i++) {
    if (rows[i][idIdx] === body.orderId) {
      sheet.getRange(i + 1, stIdx + 1).setValue(body.status)
      return ok({ updated: true })
    }
  }
  return err('Order not found: ' + body.orderId)
}
