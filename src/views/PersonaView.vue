<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { USE_CASES, PRODUCTS } from '../data/swychrData.ts'
import { useReveal } from '../composables/useReveal.ts'
import CtaBanner from '../components/CtaBanner.vue'

useReveal()
const route = useRoute()

const story = computed(() => {
  const slug = route.path.replace('/', '')
  return USE_CASES.find((u) => u.id === slug) ?? USE_CASES[0]!
})

const toolkit = computed(() =>
  story.value.tools
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p)),
)

const otherStories = computed(() => USE_CASES.filter((u) => u.id !== story.value.id))
</script>

<template>
  <div :key="story.id">
    <section class="cream" style="padding: 90px 0 60px">
      <div class="w">
        <p class="eb rv">
          <RouterLink to="/use-cases" style="text-decoration: none">Use cases</RouterLink> /
          {{ story.name }}
        </p>
        <div style="font-size: 64px" class="rv">{{ story.emoji }}</div>
        <span class="qm rv">“</span>
        <h1
          class="rv"
          style="font-size: clamp(24px, 3.4vw, 40px); font-weight: 600; line-height: 1.4; max-width: 900px"
        >
          {{ story.quote }}”
        </h1>
        <p class="rv" style="margin-top: 20px; font-weight: 700">— {{ story.name }}</p>
        <div class="rv" style="margin-top: 18px">
          <span v-for="k in story.keyTools" :key="k" class="tag">{{ k }}</span>
        </div>
      </div>
    </section>

    <section>
      <div class="w">
        <h2 class="rv">Your toolkit</h2>
        <div class="grid g3" style="margin-top: 22px">
          <RouterLink
            v-for="(p, i) in toolkit"
            :key="p.id"
            class="c rv"
            :style="{ '--i': i }"
            :to="`/${p.id}`"
          >
            <div class="ic">{{ p.icon }}</div>
            <h3>{{ p.name }}</h3>
            <p>{{ p.headline }}</p>
          </RouterLink>
        </div>

        <h3 style="margin: 48px 0 8px" class="rv">More stories</h3>
        <div>
          <RouterLink
            v-for="other in otherStories"
            :key="other.id"
            class="tag"
            :to="`/${other.id}`"
          >
            {{ other.emoji }} {{ other.name }}
          </RouterLink>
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

.qm {
  font-size: 120px;
  line-height: 0.6;
  color: var(--gold);
  font-weight: 800;
  display: block;
  margin-bottom: 10px;
}
</style>