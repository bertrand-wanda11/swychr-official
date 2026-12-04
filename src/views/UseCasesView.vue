<script setup lang="ts">
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { USE_CASES } from '../data/swychrData'
import { useReveal } from '../composables/useReveal'
import CtaBanner from '../components/CtaBanner.vue'

useReveal()

const activeIndex = ref(0)
const currentStory = computed(() => USE_CASES[activeIndex.value]!)
</script>

<template>
  <div>
    <section class="cream">
      <div class="w">
        <p class="eb rv">Use cases</p>
        <h1 class="rv">Real-world <span class="gv">stories</span></h1>
        <p class="lead rv">See how people like you use Swychr every day.</p>

        <div class="vt rv">
          <div class="tabs" role="tablist">
            <button
              v-for="(u, i) in USE_CASES"
              :key="u.id"
              type="button"
              :class="{ on: activeIndex === i }"
              @click="activeIndex = i"
            >
              {{ u.emoji }} {{ u.name }}
            </button>
          </div>

          <div :key="currentStory.id" class="qcard">
            <span class="qm">“</span>
            <p class="quote fd">{{ currentStory.quote }}”</p>
            <div>
              <b>Key tools used:</b><br />
              <span v-for="k in currentStory.keyTools" :key="k" class="tag">{{ k }}</span>
            </div>
            <p style="margin-top: 20px">
              <RouterLink class="btn p" :to="`/${currentStory.id}`">
                Read the full story →
              </RouterLink>
            </p>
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
}

.vt {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 28px;
}

.tabs {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.tabs button {
  font: 600 15px 'Montserrat', sans-serif;
  text-align: left;
  padding: 18px 20px;
  border-radius: 16px;
  border: 1px solid var(--bd);
  background: var(--bg);
  color: var(--tx);
  cursor: pointer;
  transition: 0.25s;
}

.tabs button:hover {
  transform: translateX(6px);
}

.tabs button.on {
  background: var(--v);
  color: #fff;
  border-color: var(--v);
  transform: translateX(10px);
}

.qcard {
  background: var(--bg);
  border: 1px solid var(--bd);
  border-radius: 28px;
  padding: 40px;
  position: relative;
}

.qm {
  font-size: 120px;
  line-height: 0.6;
  color: var(--gold);
  font-weight: 800;
  display: block;
  margin-bottom: 10px;
}

.quote {
  font-size: clamp(18px, 2.1vw, 24px);
  line-height: 1.55;
  font-weight: 500;
  margin-bottom: 20px;
}

.fd {
  animation: up 0.6s backwards;
}

@media (max-width: 900px) {
  .vt {
    grid-template-columns: 1fr;
  }

  .tabs {
    flex-direction: row;
    flex-wrap: wrap;
  }

  .tabs button:hover,
  .tabs button.on {
    transform: none;
  }

  .qcard {
    padding: 28px 22px;
  }
}
</style>