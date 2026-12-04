<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const mobileOpen = ref(false)

const IOS_URL = 'https://apps.apple.com/ae/app/swychr/id1586029318'
const ANDROID_URL = 'https://play.google.com/store/apps/details?id=com.innobins.jtqwallet'

const navItems = [
  { label: 'Features', to: '/features' },
  { label: 'Use Cases', to: '/use-cases' },
  { label: 'Coverage', to: '/coverage' },
  { label: 'About', to: '/about' },
  { label: 'Help Center', to: '/help' },
]

const closeMobile = () => {
  mobileOpen.value = false
}

const handleGetApp = () => {
  closeMobile()
  const ua = navigator.userAgent || ''
  if (/iPad|iPhone|iPod/.test(ua)) {
    window.open(IOS_URL, '_blank', 'noopener,noreferrer')
  } else if (/Android/i.test(ua)) {
    window.open(ANDROID_URL, '_blank', 'noopener,noreferrer')
  } else {
    router.push('/#download')
  }
}
</script>

<template>
  <header class="site-header">
    <div class="w nav">
      <RouterLink class="logo" to="/" @click="closeMobile">
        <img class="lp" alt="Swychr" src="/images/logo-purple.png" />
        <img class="lw" alt="Swychr" src="/images/logo-white.png" />
      </RouterLink>

      <nav class="links" aria-label="Primary Navigation">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          :class="{ on: route.path === item.to }"
        >
          {{ item.label }}
        </RouterLink>
      </nav>

      <button type="button" class="btn p desktop-cta" @click="handleGetApp">Get the App</button>

      <button
        class="burger"
        type="button"
        :aria-expanded="mobileOpen"
        aria-label="Toggle navigation menu"
        @click="mobileOpen = !mobileOpen"
      >
        {{ mobileOpen ? '✕' : '☰' }}
      </button>
    </div>

    <!-- Mobile Menu -->
    <div v-if="mobileOpen" class="mobile-menu">
      <div class="w mobile-menu-inner">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          :class="{ on: route.path === item.to }"
          @click="closeMobile"
        >
          {{ item.label }}
        </RouterLink>
        <button type="button" class="btn p mobile-cta" @click="handleGetApp">Get the App</button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  background: var(--bg);
  border-bottom: 1px solid var(--bd);
  z-index: 20;
  padding-top: env(safe-area-inset-top, 0px);
}

.nav {
  display: flex;
  align-items: center;
  gap: 20px;
  height: 64px;
}

.logo {
  display: flex;
  align-items: center;
  text-decoration: none;
}

.logo img {
  height: 30px;
  width: auto;
  display: block;
}

.lw {
  display: none !important;
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme='light']) .lp {
    display: none !important;
  }
  :root:not([data-theme='light']) .lw {
    display: block !important;
  }
}

:root[data-theme='dark'] .lp {
  display: none !important;
}

:root[data-theme='dark'] .lw {
  display: block !important;
}

.links {
  display: flex;
  gap: 18px;
  flex: 1;
  overflow-x: auto;
  align-items: center;
}

.links a {
  color: var(--mu);
  text-decoration: none;
  font-size: 14px;
  white-space: nowrap;
  transition: color 0.2s;
}

.links a:hover {
  color: var(--tx);
}

.links a.on {
  color: var(--tx);
  font-weight: 700;
}

.nav .btn {
  border-radius: 999px;
  padding: 10px 18px;
}

.burger {
  display: none;
  background: none;
  border: 1px solid var(--bd);
  border-radius: 10px;
  width: 42px;
  height: 42px;
  font-size: 20px;
  color: var(--tx);
  cursor: pointer;
  align-items: center;
  justify-content: center;
}

.mobile-menu {
  background: var(--bg);
  border-top: 1px solid var(--bd);
  padding: 18px 0 24px;
  box-shadow: 0 24px 48px -20px rgba(39, 5, 58, 0.35);
}

.mobile-menu-inner {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.mobile-menu-inner a:not(.btn) {
  color: var(--tx);
  text-decoration: none;
  font-size: 15px;
  font-weight: 600;
  padding: 4px 0;
}

.mobile-menu-inner a.on {
  color: var(--v);
}

.mobile-cta {
  width: 100%;
  text-align: center;
  border-radius: 999px;
  margin-top: 6px;
}

@media (max-width: 820px) {
  .links,
  .desktop-cta {
    display: none;
  }

  .burger {
    display: flex;
    margin-left: auto;
  }
}
</style>