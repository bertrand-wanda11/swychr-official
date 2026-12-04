<script setup lang="ts">
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { FAQS } from '../data/swychrData'
import { useReveal } from '../composables/useReveal'

useReveal()

const search = ref('')

const groupedFaqs = computed(() => {
  const q = search.value.trim().toLowerCase()
  const filtered = q
    ? FAQS.filter(
        (item) =>
          item.question.toLowerCase().includes(q) ||
          item.answer.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q),
      )
    : FAQS

  const categories = Array.from(new Set(filtered.map((item) => item.category)))
  return categories.map((category) => ({
    category,
    items: filtered.filter((item) => item.category === category),
  }))
})
</script>

<template>
  <div>
    <section class="hh">
      <div class="w">
        <p class="eb rv">Help Center</p>
        <h1 class="rv">How can we <span class="gv">help?</span></h1>
        <input v-model="search" class="search rv" placeholder="Search questions…" />
      </div>
    </section>

    <section>
      <div class="w">
        <div v-for="group in groupedFaqs" :key="group.category" class="rv">
          <h3 style="margin: 26px 0 12px; color: var(--v)">{{ group.category }}</h3>
          <details v-for="faq in group.items" :key="faq.question">
            <summary>{{ faq.question }}</summary>
            <p>{{ faq.answer }}</p>
          </details>
        </div>

        <p v-if="!groupedFaqs.length" style="color: var(--mu); text-align: center">
          No matching questions found. Try another keyword or contact support below.
        </p>

        <div class="c h rv" style="margin-top: 36px; text-align: center">
          <h3>Still need help?</h3>
          <p style="margin-bottom: 16px">Our support team is a message away.</p>
          <RouterLink class="btn p" to="/contact">Contact Support</RouterLink>
        </div>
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
}

.hh {
  background: radial-gradient(circle at 20% 0, #e1c6eb, transparent 55%), var(--sf);
  padding: 80px 0 56px;
  text-align: center;
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme='light']) .hh {
    background: radial-gradient(circle at 20% 0, #440c64, transparent 55%), var(--sf);
  }
}

:root[data-theme='dark'] .hh {
  background: radial-gradient(circle at 20% 0, #440c64, transparent 55%), var(--sf);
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
  margin: 0 auto;
  outline: none;
}

.search:focus {
  border-color: var(--gold);
}

details {
  border: 1px solid var(--bd);
  border-radius: 18px;
  padding: 18px 22px;
  margin-bottom: 12px;
  background: var(--bg);
  transition: 0.25s;
}

details[open] {
  border-color: var(--v);
  box-shadow: 0 14px 30px -20px var(--v);
}

summary {
  font-weight: 700;
  cursor: pointer;
  list-style: none;
  display: flex;
  justify-content: space-between;
  gap: 12px;
}

summary::-webkit-details-marker {
  display: none;
}

summary::after {
  content: '+';
  color: var(--v);
  font-size: 22px;
  line-height: 1;
}

details[open] summary::after {
  content: '–';
}

details p {
  color: var(--mu);
  margin-top: 10px;
  font-size: 15px;
  animation: up 0.4s;
}
</style>