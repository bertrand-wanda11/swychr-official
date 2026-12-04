<script setup lang="ts">
import { useReveal } from '../composables/useReveal'

useReveal()

const services = [
  'Wallet & P2P',
  'Virtual cards',
  'Virtual accounts',
  'Mobile Money bridge',
  'Web & mobile apps',
]
</script>

<template>
  <div>
    <section class="hh">
      <div class="w">
        <p class="eb rv">Status</p>
        <h1 class="rv"><span class="dot"></span>All systems <span class="gv">operational</span></h1>
        <p class="lead rv" style="margin-left: auto; margin-right: auto">
          Live status of Swychr services.
        </p>
      </div>
    </section>

    <section>
      <div class="w" style="max-width: 760px">
        <div
          v-for="(srv, i) in services"
          :key="srv"
          class="c st rv"
          :style="{ marginBottom: '12px', '--i': i }"
        >
          <b>{{ srv }}</b>
          <span><span class="dot"></span>Operational</span>
        </div>
        <p class="sub rv" style="margin-top: 20px; font-size: 13px">
          Placeholder data: connect to your real status feed before launch.
        </p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.rv:not(.in) {
  opacity: 0;
}

.rv.in {
  animation: up 0.85s cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
  animation-delay: calc(var(--i, 0) * 90ms);
}

.hh {
  background: radial-gradient(circle at 20% 0, #e1c6eb, transparent 55%), var(--sf);
  padding: 80px 0 56px;
  text-align: center;
}

.st {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
}

.dot {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #22c55e;
  margin-right: 10px;
  animation: pu 2s infinite;
}
</style>