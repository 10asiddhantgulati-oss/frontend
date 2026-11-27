<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

// Same-origin Vite proxy → Superset login page (username/password form)
const SUPERSET_EMBED_URL = '/login/'
const SUPERSET_DIRECT_URL = 'http://localhost:8088/login/'

function openDirect() {
  window.open(SUPERSET_DIRECT_URL, '_blank', 'noopener,noreferrer')
}

function goHome() {
  router.push('/')
}
</script>

<template>
  <div class="superset-page">
    <header class="toolbar">
      <div class="left">
        <button class="btn ghost" @click="goHome">← Back to Home</button>
        <h1>Login for Superset</h1>
      </div>
      <div class="right">
        <span class="port-badge">Port 8088</span>
        <button class="btn" @click="openDirect">Open Direct URL</button>
      </div>
    </header>

    <div class="frame-wrap">
      <iframe
        class="superset-frame"
        :src="SUPERSET_EMBED_URL"
        title="Apache Superset Login"
        allow="fullscreen"
      />
    </div>

    <p class="hint">
      The Superset username/password login page is embedded below via iframe
      (proxied through the Vue app so it loads on the same origin).
      Docker Superset: <code>http://localhost:8088/</code>
    </p>
  </div>
</template>

<style scoped>
.superset-page {
  min-height: 100vh;
  background: #0b1220;
  color: #e5e7eb;
  display: flex;
  flex-direction: column;
}

.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 14px 20px;
  background: #111827;
  border-bottom: 1px solid #1f2937;
}

.left,
.right {
  display: flex;
  align-items: center;
  gap: 12px;
}

h1 {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 600;
}

.port-badge {
  font-size: 0.8rem;
  padding: 4px 10px;
  border-radius: 999px;
  background: #1e3a5f;
  color: #93c5fd;
}

.btn {
  border: none;
  border-radius: 8px;
  padding: 8px 14px;
  background: #2563eb;
  color: white;
  cursor: pointer;
  font-weight: 600;
}

.btn.ghost {
  background: transparent;
  border: 1px solid #374151;
  color: #e5e7eb;
}

.btn:hover {
  filter: brightness(1.08);
}

.frame-wrap {
  flex: 1;
  min-height: 0;
  padding: 12px 12px 0;
}

.superset-frame {
  width: 100%;
  height: calc(100vh - 110px);
  border: 1px solid #1f2937;
  border-radius: 12px;
  background: white;
}

.hint {
  margin: 8px 16px 14px;
  font-size: 0.85rem;
  color: #9ca3af;
}

code {
  color: #93c5fd;
}
</style>
