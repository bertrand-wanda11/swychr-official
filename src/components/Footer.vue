<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { FOOTER_COLUMNS } from '../data/swychrData'
</script>

<template>
  <footer class="dk">
    <div class="w">
      <RouterLink class="logo" to="/">
        <img alt="Swychr" src="/images/logo-white.png" />
      </RouterLink>

      <div class="fc">
        <div v-for="col in FOOTER_COLUMNS" :key="col.heading">
          <h4>{{ col.heading }}</h4>
          <template v-for="link in col.links" :key="link.label">
            <a
              v-if="'href' in link"
              :href="link.href"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ link.label }}
            </a>
            <RouterLink v-else :to="link.to">
              {{ link.label }}
            </RouterLink>
          </template>
        </div>
      </div>

      <p>
        Swychr is a consumer technology product powered by The Swych Group Inc. (TSG). Visit
        <a
          href="https://theswychgroup.io"
          target="_blank"
          rel="noopener noreferrer"
          style="color: var(--gold)"
        >
          theswychgroup.io ↗
        </a>
      </p>
      <p style="margin-top: 10px; font-size: 13px">
        © 2026 Swychr. All rights reserved. Swychr is a technology platform and not a depository
        bank; banking and remittance services are provided by licensed partners and regulated
        cooperative entities.
      </p>
    </div>
  </footer>
</template>

<style scoped>
footer {
  padding: 64px 0 32px;
  font-size: 14px;
  color: var(--mu);
}

.logo {
  display: inline-flex;
  align-items: center;
  text-decoration: none;
}

.logo img {
  height: 30px;
  width: auto;
  display: block;
}

.fc {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 28px;
  margin: 28px 0;
}

.fc h4 {
  color: #fff;
  margin-bottom: 12px;
  font-size: 14px;
}

.fc a {
  display: block;
  color: var(--mu);
  text-decoration: none;
  margin-bottom: 8px;
  transition: 0.2s;
}

.fc a:hover {
  color: var(--gold);
  transform: translateX(4px);
}

@media (max-width: 900px) {
  .fc {
    grid-template-columns: 1fr;
  }
}
</style>