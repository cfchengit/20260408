<template>
  <div class="app-wrapper">
    <!-- 頂部導覽列 -->
    <nav class="top-nav">
      <div class="nav-inner">
        <div class="nav-brand">
          <span class="brand-icon">🍜</span>
          <div>
            <p class="brand-name">阿龍小吃店</p>
            <p class="brand-sub">點餐系統</p>
          </div>
        </div>
        <div class="nav-links">
          <router-link to="/" class="nav-link">
            <span class="nav-icon">📋</span>
            <span>點餐</span>
          </router-link>
          <router-link to="/kitchen" class="nav-link">
            <span class="nav-icon">👨‍🍳</span>
            <span>廚房</span>
          </router-link>
          <router-link to="/admin" class="nav-link">
            <span class="nav-icon">📊</span>
            <span>管理</span>
          </router-link>
        </div>
      </div>
    </nav>

    <!-- 主內容 -->
    <main class="main-content">
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
  </div>
</template>

<script setup>
// App.vue 僅負責佈局，邏輯在各 View 中
</script>

<style scoped>
.app-wrapper {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* ── 頂部導覽 ── */
.top-nav {
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--ink);
  border-bottom: 2px solid var(--accent);
}

.nav-inner {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 1.25rem;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.nav-brand {
  display: flex;
  align-items: center;
  gap: 10px;
}

.brand-icon { font-size: 24px; }

.brand-name {
  font-family: var(--font-serif);
  font-size: 16px;
  font-weight: 700;
  color: var(--cream);
  letter-spacing: 0.05em;
  line-height: 1.2;
}

.brand-sub {
  font-size: 11px;
  color: var(--ink-muted);
  letter-spacing: 0.08em;
}

.nav-links {
  display: flex;
  gap: 4px;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  border-radius: var(--radius);
  text-decoration: none;
  font-size: 14px;
  color: var(--ink-muted);
  transition: all 0.18s;
}

.nav-link:hover { color: var(--cream); background: rgba(255,255,255,0.08); }
.nav-link.router-link-active { color: var(--cream); background: var(--accent); }
.nav-icon { font-size: 16px; }

.main-content { flex: 1; }

/* 頁面切換動畫 */
.page-enter-active, .page-leave-active { transition: all 0.22s ease; }
.page-enter-from { opacity: 0; transform: translateY(8px); }
.page-leave-to  { opacity: 0; transform: translateY(-8px); }

@media (max-width: 600px) {
  .nav-link span:last-child { display: none; }
  .brand-sub { display: none; }
}
</style>
