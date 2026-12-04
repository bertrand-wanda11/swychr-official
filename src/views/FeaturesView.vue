<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { PRODUCTS } from '../data/swychrData'
import { useReveal } from '../composables/useReveal'
import CtaBanner from '../components/CtaBanner.vue'

useReveal()
</script>

<template>
  <div>
    <section style="padding-top: 80px">
      <div class="w">
        <p class="eb rv">Features</p>
        <h1 class="rv" style="max-width: 820px">
          One wallet. <span class="gv">Six powerful pillars.</span>
        </h1>
        <p class="lead rv">Explore everything Swychr does for your money.</p>

        <div v-for="(p, i) in PRODUCTS" :key="p.id" class="zz">
          <div class="rv">
            <div class="num">0{{ i + 1 }}</div>
            <h2>{{ p.name }}</h2>
            <h3>{{ p.headline }}</h3>
            <p class="lead" style="font-size: 16px; margin: 8px 0 0">{{ p.description }}</p>
            <ul class="ck">
              <li v-for="b in p.bullets" :key="b">{{ b }}</li>
            </ul>
            <RouterLink class="btn p" :to="`/${p.id}`">Explore {{ p.name }} →</RouterLink>
          </div>
          <div
            class="pv rv"
            :style="{ '--i': 1, background: `linear-gradient(145deg, ${p.gradient})` }"
          >
            {{ p.icon }}
          </div>
        </div>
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

.zz {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 56px;
  align-items: center;
  padding: 56px 0;
  border-bottom: 1px solid var(--bd);
}

.zz:nth-child(even) .pv {
  order: -1;
}

.pv {
  aspect-ratio: 1.15;
  border-radius: 32px;
  display: grid;
  place-items: center;
  color: #fff;
  font-size: 76px;
  font-weight: 800;
  position: relative;
  overflow: hidden;
  transition: 0.4s;
}

.pv:hover {
  transform: scale(1.03) rotate(-1deg);
}

.pv::after {
  content: '';
  position: absolute;
  width: 60%;
  aspect-ratio: 1;
  border: 2px solid rgba(255, 255, 255, 0.25);
  border-radius: 50%;
  animation: dr 12s ease-in-out infinite;
}

.num {
  font-size: 64px;
  font-weight: 800;
  color: var(--bd);
  line-height: 1;
}

@media (max-width: 900px) {
  .zz {
    grid-template-columns: 1fr;
    gap: 28px;
  }

  .zz:nth-child(even) .pv {
    order: 0;
  }
}
</style>