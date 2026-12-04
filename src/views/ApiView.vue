<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useReveal } from '../composables/useReveal'
import CtaBanner from '../components/CtaBanner.vue'

useReveal()

const apiFeatures = [
  ['Wallets & P2P', 'Hold stablecoins and move value between users.'],
  ['Card issuing', 'Issue USD virtual cards on demand.'],
  ['Virtual accounts', 'Collect in USD, EUR, GBP, BRL and COP.'],
  ['On & off-ramps', 'Pay out to Mobile Money and local banks.'],
]
</script>

<template>
  <div>
    <section class="dk dots" style="padding: 90px 0">
      <div class="w">
        <p class="eb rv">Developers</p>
        <h1 class="rv">Build on <span class="g">SwychConnect</span></h1>
        <p class="lead rv">
          Plug Swychr’s wallets, cards, virtual accounts and local rails into your own product
          through one API.
        </p>
        <RouterLink class="btn p rv" to="/contact">Request access</RouterLink>
      </div>
    </section>

    <section>
      <div class="w">
        <div class="grid g4">
          <div
            v-for="(item, i) in apiFeatures"
            :key="item[0]"
            class="c h rv"
            :style="{ '--i': i }"
          >
            <div class="ic dev">{ }</div>
            <h3>{{ item[0] }}</h3>
            <p>{{ item[1] }}</p>
          </div>
        </div>
        <p class="sub rv" style="margin-top: 24px">
          Docs and sandbox access are provided on request.
        </p>
      </div>
    </section>

    <CtaBanner />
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

.dots {
  background-image: radial-gradient(rgba(203, 155, 219, 0.2) 1.4px, transparent 1.4px);
  background-size: 28px 28px;
}

.dev {
  font-family: ui-monospace, Menlo, monospace;
}
</style>