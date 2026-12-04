<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { PRODUCTS } from '../data/swychrData'
import { useReveal } from '../composables/useReveal'
import CtaBanner from '../components/CtaBanner.vue'

useReveal()
const route = useRoute()

const product = computed(() => {
  const slug = route.path.replace('/', '')
  return PRODUCTS.find((p) => p.id === slug) ?? PRODUCTS[0]!
})

const relatedProducts = computed(() =>
  PRODUCTS.filter((p) => p.id !== product.value.id).slice(0, 3),
)
</script>

<template>
  <div :key="product.id">
    <section class="ph" :style="{ background: `linear-gradient(135deg, ${product.gradient})` }">
      <div class="big">{{ product.icon }}</div>
      <div class="w" style="position: relative">
        <p class="eb rv" style="color: #fff; opacity: 0.8">
          <RouterLink to="/features" style="text-decoration: none">Features</RouterLink> /
          {{ product.name }}
        </p>
        <h1 class="rv" style="max-width: 760px">{{ product.headline }}</h1>
        <p class="lead rv">{{ product.description }}</p>
        <RouterLink class="btn p rv" to="/#download">Get the App</RouterLink>
      </div>
    </section>

    <section>
      <div class="w">
        <div class="grid g2" style="align-items: start">
          <div>
            <p class="eb rv">What you get</p>
            <h2 class="rv">{{ product.name }}</h2>
          </div>
          <div>
            <div
              v-for="(b, i) in product.bullets"
              :key="b"
              class="c h rv"
              :style="{ marginBottom: '14px', '--i': i }"
            >
              <p style="color: var(--tx); font-weight: 600; font-size: 16px">✓ {{ b }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="alt">
      <div class="w">
        <h2 class="rv">How it works</h2>
        <p class="sub rv">Three steps to get going.</p>
        <div class="steps">
          <div class="c rv">
            <h3>Create your account</h3>
            <p>Self-serve and instant. Verify with biometrics.</p>
          </div>
          <div class="c rv" style="--i: 1">
            <h3>Fund your wallet</h3>
            <p>Deposit stablecoins on-chain or use Mobile Money and bank rails.</p>
          </div>
          <div class="c rv" style="--i: 2">
            <h3>{{ product.ctaStep }}</h3>
            <p>Everything runs from one app.</p>
          </div>
        </div>
      </div>
    </section>

    <section>
      <div class="w">
        <h2 class="rv">Explore more of Swychr</h2>
        <div class="grid g3" style="margin-top: 24px">
          <RouterLink
            v-for="(r, i) in relatedProducts"
            :key="r.id"
            class="c rv"
            :style="{ '--i': i }"
            :to="`/${r.id}`"
          >
            <div class="ic">{{ r.icon }}</div>
            <h3>{{ r.name }}</h3>
            <p>{{ r.headline }}</p>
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

.ph {
  padding: 84px 0 70px;
  color: #fff;
  position: relative;
  overflow: hidden;
}

.ph .big {
  position: absolute;
  right: 4%;
  top: 50%;
  transform: translateY(-50%);
  font-size: clamp(120px, 22vw, 300px);
  font-weight: 800;
  opacity: 0.14;
  animation: fl 8s ease-in-out infinite;
}

.ph .lead {
  color: #f0e3f5;
}

.steps {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
  counter-reset: s;
}

.steps .c {
  position: relative;
  padding-top: 56px;
}

.steps .c::before {
  counter-increment: s;
  content: counter(s);
  position: absolute;
  top: -18px;
  left: 24px;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--gold);
  color: var(--ink);
  display: grid;
  place-items: center;
  font-weight: 800;
}

@media (max-width: 900px) {
  .steps {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .ph .big {
    opacity: 0.08;
  }
}
</style>