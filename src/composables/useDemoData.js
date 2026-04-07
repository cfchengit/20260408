// ====================================================
// useDemoData.js - 離線 Demo 資料
// 當尚未設定 Google Sheets 時使用
// ====================================================
export const DEMO_MENU = [
  // 麵飯
  { id: 1, category: '麵飯', emoji: '🍜', name: '滷肉飯', desc: '祖傳配方三十年，香滷豬肉鋪滿飯', price: 50, tag: '招牌' },
  { id: 2, category: '麵飯', emoji: '🍝', name: '乾麵', desc: '手工拉麵 Q 彈有勁，自製醬料', price: 55, tag: '' },
  { id: 3, category: '麵飯', emoji: '🍲', name: '牛肉麵', desc: '紅燒湯頭燉煮四小時，麵條爽滑', price: 130, tag: '熱門' },
  { id: 4, category: '麵飯', emoji: '🥣', name: '排骨飯', desc: '酥炸嫩排骨佐白飯，附泡菜', price: 90, tag: '' },
  { id: 5, category: '麵飯', emoji: '🥘', name: '控肉飯', desc: '東坡肉風格，入口即化', price: 95, tag: '' },
  // 小菜
  { id: 6, category: '小菜', emoji: '🥚', name: '滷蛋', desc: '入味滷蛋，兩顆一份', price: 20, tag: '' },
  { id: 7, category: '小菜', emoji: '🥬', name: '燙青菜', desc: '當日市場新鮮時蔬', price: 30, tag: '' },
  { id: 8, category: '小菜', emoji: '🫘', name: '滷豆腐', desc: '板豆腐滷入味，淋醬油膏', price: 35, tag: '' },
  { id: 9, category: '小菜', emoji: '🐷', name: '豬耳朵', desc: '脆口涼拌，老饕必點', price: 45, tag: '熱門' },
  // 湯品
  { id: 10, category: '湯品', emoji: '🍵', name: '蛋花湯', desc: '清淡爽口，每日現熬', price: 25, tag: '' },
  { id: 11, category: '湯品', emoji: '🍥', name: '貢丸湯', desc: '手工貢丸 Q 彈有勁', price: 35, tag: '熱門' },
  { id: 12, category: '湯品', emoji: '🐟', name: '魚丸湯', desc: '新鮮魚漿製成，鮮甜無腥味', price: 40, tag: '' },
  // 飲料
  { id: 13, category: '飲料', emoji: '🧋', name: '紅茶', desc: '自製冷泡大葉紅茶', price: 25, tag: '' },
  { id: 14, category: '飲料', emoji: '🥤', name: '冬瓜茶', desc: '古早味冬瓜茶，微甜清爽', price: 25, tag: '' },
  { id: 15, category: '飲料', emoji: '🍺', name: '台灣啤酒', desc: '330ml 罐裝', price: 40, tag: '' },
]

export const DEMO_ORDERS = [
  {
    id: 'ORD001',
    tableNumber: 'A3',
    items: '[{"name":"滷肉飯","qty":2,"price":50},{"name":"貢丸湯","qty":2,"price":35}]',
    totalAmount: 170,
    note: '不加辣',
    status: 'pending',
    createdAt: new Date(Date.now() - 5 * 60000).toISOString(),
  },
  {
    id: 'ORD002',
    tableNumber: '外帶',
    items: '[{"name":"牛肉麵","qty":1,"price":130},{"name":"滷蛋","qty":2,"price":20}]',
    totalAmount: 170,
    note: '',
    status: 'cooking',
    createdAt: new Date(Date.now() - 12 * 60000).toISOString(),
  },
  {
    id: 'ORD003',
    tableNumber: 'B1',
    items: '[{"name":"排骨飯","qty":3,"price":90},{"name":"燙青菜","qty":2,"price":30}]',
    totalAmount: 330,
    note: '青菜不要蒜',
    status: 'done',
    createdAt: new Date(Date.now() - 25 * 60000).toISOString(),
  },
]
