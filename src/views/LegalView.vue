<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { LEGAL_DOCS } from '../data/swychrData'
import { useReveal } from '../composables/useReveal'

useReveal()
const route = useRoute()

const doc = computed(() => {
  const slug = route.path.replace('/', '')
  return LEGAL_DOCS[slug] ?? LEGAL_DOCS.privacy!
})

const scrollToSection = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <div :key="doc.title">
    <section class="lh">
      <div class="w">
        <p class="eb rv">Legal</p>
        <h1 class="rv" style="font-size: clamp(30px, 4vw, 48px)">{{ doc.title }}</h1>
        <p style="color: var(--mu)">Last updated: November 2026</p>
      </div>
    </section>

    <div class="w lg">
      <div class="toc">
        <button
          v-for="(sec, i) in doc.sections"
          :key="sec"
          type="button"
          @click="scrollToSection(`s${i}`)"
        >
          {{ sec }}
        </button>
      </div>

      <div>
        <template v-for="(sec, i) in doc.sections" :key="sec">
          <h3 :id="`s${i}`" class="rv">{{ sec }}</h3>
          <p class="rv">
            Placeholder: final wording to be supplied by Swychr’s legal and compliance team.
          </p>
        </template>

        <p class="rv" style="margin-top: 30px">
          Swychr is a technology platform and not a depository bank; banking and remittance services
          are provided by licensed partners and regulated cooperative entities.
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.rv:not(.in) {
  opacity: 0;
}

.rv.in {
  animation: up 0.85s cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
}

.lg {
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 48px;
  padding: 56px 0;
}

.toc {
  position: sticky;
  top: 96px;
  align-self: start;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.toc button {
  text-align: left;
  font: 600 14px 'Montserrat', sans-serif;
  background: none;
  border: 0;
  border-left: 3px solid var(--bd);
  padding: 8px 14px;
  color: var(--mu);
  cursor: pointer;
  transition: 0.2s;
}

.toc button:hover {
  border-color: var(--gold);
  color: var(--tx);
}

.lg h3 {
  margin-top: 30px;
  scroll-margin-top: 96px;
}

.lg p {
  color: var(--mu);
}

.lh {
  padding: 70px 0 40px;
  border-bottom: 1px solid var(--bd);
  background: linear-gradient(90deg, var(--sf), var(--bg));
}

@media (max-width: 900px) {
  .lg {
    grid-template-columns: 1fr;
    gap: 28px;
  }

  .toc {
    position: static;
  }
}
</style>