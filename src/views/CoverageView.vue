<script setup lang="ts">
import { ref, computed } from 'vue'
import { REGIONS, CARRIERS } from '../data/swychrData'
import { useReveal } from '../composables/useReveal'
import CtaBanner from '../components/CtaBanner.vue'

useReveal()

const activeRegion = ref(0)
const query = ref('')

const visibleChips = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (q) {
    const allCountries = REGIONS.flatMap((r) => r.countries)
    return [...allCountries, ...CARRIERS].filter((item) => item.toLowerCase().includes(q))
  }
  return REGIONS[activeRegion.value]?.countries ?? []
})

const selectRegion = (idx: number) => {
  activeRegion.value = idx
  query.value = ''
}
</script>

<template>
  <div>
    <section class="dk dots" style="padding: 84px 0">
      <div class="w">
        <p class="eb rv">Coverage</p>
        <h1 class="rv">Connected across <span class="g">125+ countries</span> and corridors</h1>
        <p class="lead rv">Pick a region, or search for your country or carrier.</p>

        <input
          v-model="query"
          class="search rv"
          placeholder="Search your country or carrier (e.g., MTN, Orange, Vodafone, SEPA)…"
        />

        <div class="rb rv">
          <button
            v-for="(r, i) in REGIONS"
            :key="r.name"
            type="button"
            :class="{ on: !query.trim() && activeRegion === i }"
            @click="selectRegion(i)"
          >
            {{ r.name }}
          </button>
        </div>

        <div style="min-height: 140px">
          <template v-if="visibleChips.length">
            <span
              v-for="(chip, i) in visibleChips"
              :key="`${chip}-${i}`"
              class="chip"
              :style="{ '--i': i }"
            >
              {{ chip }}
            </span>
          </template>
          <p v-else style="color: var(--mu)">No match yet. Try MTN, Orange or SEPA.</p>
        </div>

        <h3 style="margin-top: 36px" class="rv">Carriers &amp; rails</h3>
        <div>
          <span v-for="c in CARRIERS" :key="c" class="tag">{{ c }}</span>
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
}

.dots {
  background-image: radial-gradient(rgba(203, 155, 219, 0.2) 1.4px, transparent 1.4px);
  background-size: 28px 28px;
}

.rb {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 22px;
}

.rb button {
  font: 600 14px 'Montserrat', sans-serif;
  padding: 11px 20px;
  border-radius: 999px;
  border: 1px solid var(--bd);
  background: transparent;
  color: var(--tx);
  cursor: pointer;
  transition: 0.25s;
}

.rb button.on {
  background: var(--gold);
  color: var(--ink);
  border-color: var(--gold);
}

.chip {
  display: inline-block;
  padding: 12px 20px;
  margin: 6px 8px 6px 0;
  border-radius: 14px;
  background: var(--sf);
  border: 1px solid var(--bd);
  font-weight: 600;
  animation: pop 0.5s backwards;
  animation-delay: calc(var(--i, 0) * 45ms);
}

.search {
  width: 100%;
  max-width: 560px;
  padding: 16px 24px;
  border-radius: 999px;
  border: 1px solid var(--bd);
  background: var(--bg);
  color: var(--tx);
  font: 500 15px 'Montserrat', sans-serif;
  margin-bottom: 24px;
  outline: none;
}

.search:focus {
  border-color: var(--gold);
}
</style>