<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { PRODUCTS, USE_CASES, SECURITY_PILLARS } from '../data/swychrData'
import { useReveal } from '../composables/useReveal'
import CtaBanner from '../components/CtaBanner.vue'

useReveal()

const wallets = [
  { label: 'USD ACH', balance: '$1.00' },
  { label: 'pUSD', balance: '$1.00' },
  { label: 'USDC', balance: '$1.00' },
  { label: 'USDT', balance: '$1.00' },
  { label: 'EUR IBAN', balance: '€0.92' },
  { label: 'GBP', balance: '£0.79' },
]

const activeWallet = ref(wallets[0]!)

const marqueeItems = [
  'Stablecoin Wallet',
  '◆',
  'USD Virtual Cards',
  '◆',
  'Global Virtual Accounts',
  '◆',
  'Mobile Money Bridge',
  '◆',
  'Web3 Earn',
  '◆',
  'Airtime & Bills',
  '◆',
]

const comparisonRows = [
  [
    'Account opening speed',
    'Days / physical paperwork',
    'Hours',
    'Instant (self-serve)',
  ],
  [
    'P2P transfer fees',
    'High ($15–$40 wires)',
    '3%–8% hidden FX markups',
    'Free & zero markups',
  ],
  [
    'Virtual dollar cards',
    'Rare, strict $20–$100 monthly caps',
    'High issuance fees, fails on ads',
    'Instant, no low limits, contactless',
  ],
  [
    'Global receiving accounts',
    'Impossible without local residency',
    'Limited',
    'USD, EUR, GBP, BRL, COP',
  ],
  [
    'Direct Mobile Money exit',
    'No',
    'Fragmented',
    'Direct in seconds across Africa',
  ],
  [
    'Yield on idle dollars',
    '0.01%–0.5%',
    'None',
    'Competitive stablecoin yields',
  ],
]
</script>

<template>
  <div>
    <!-- 1. Hero + Marquee -->
    <section id="download" class="dk hero1">
      <div
        class="orb"
        style="width: 420px; height: 420px; background: #8312aa; top: -80px; left: -100px"
      ></div>
      <div
        class="orb"
        style="
          width: 340px;
          height: 340px;
          background: #ffc700;
          opacity: 0.22;
          right: -60px;
          bottom: 40px;
          animation-delay: -6s;
        "
      ></div>

      <div class="w hero">
        <div>
          <span class="badge rv">⚡ The Stablecoin Super-Wallet for Emerging Markets &amp; Beyond</span>
          <h1 class="rv" style="--i: 1">
            Your Money. <span class="g">Borderless, Stable, and Instant.</span>
          </h1>
          <p class="lead rv" style="--i: 2">
            Send money globally with zero friction, spend with virtual USD cards anywhere, earn
            high-yield returns on stablecoins, and receive funds via global virtual accounts—bridged
            seamlessly to your local Mobile Money and bank accounts.
          </p>

          <div class="row rv" style="--i: 3">
            <a class="store" href="https://apps.apple.com/ae/app/swychr/id1586029318">
              Download on the
              <b>iOS · App Store</b>
            </a>
            <a class="store" href="https://play.google.com/store/apps/details?id=com.innobins.jtqwallet">
              Get it on
              <b>Android · Google Play</b>
            </a>
          <a class="qr-wrap" href="#download" title="Scan to download SwyChr">
            <img
              class="qr"
              src="/images/qr-download.svg"
              alt="Scan QR code to download the SwyChr app"
            />
            <small class="qr-text">Scan to download</small>
          </a>
          </div>

          <div class="proof rv" style="--i: 4">
            <div>
              <b>★★★★★ 4.8/5</b>
              Rating
            </div>
            <div>
              <b>70,000+</b>
              Active users · 30+ countries
            </div>
            <div>
              <b>25,000+</b>
              Virtual cards issued
            </div>
            <div>
              <b>$60M+</b>
              Volume processed
            </div>
          </div>
        </div>

        <div class="vis rv" style="--i: 2">
          <div class="dash">
            <small>Total balance</small>
            <h3>{{ activeWallet.balance }}</h3>
            <div class="pills-wrap">
              <button
                v-for="w in wallets"
                :key="w.label"
                type="button"
                class="pill"
                :class="{ active: activeWallet.label === w.label }"
                @click="activeWallet = w"
              >
                {{ w.label }}
              </button>
            </div>
          </div>

          <div class="card3d">
            <b>swychr</b>
            <span>•••• 4821 · USD Virtual · Contactless</span>
          </div>

          <div class="toast">✅ MoMo payout confirmed</div>
        </div>
      </div>

      <div class="mq">
        <div>
          <span v-for="(item, idx) in [...marqueeItems, ...marqueeItems]" :key="idx">
            {{ item }}
          </span>
        </div>
      </div>
    </section>

    
    <div class="band">
      <div class="w grid g4 stats-band-grid">
        <div class="rv">
          <b data-n="70000" data-p="" data-s="+">70,000+</b>
          <span>Active users</span>
        </div>
        <div class="rv" style="--i: 1">
          <b data-n="30" data-p="" data-s="+">30+</b>
          <span>Countries</span>
        </div>
        <div class="rv" style="--i: 2">
          <b data-n="25000" data-p="" data-s="+">25,000+</b>
          <span>Virtual cards issued</span>
        </div>
        <div class="rv" style="--i: 3">
          <b data-n="60" data-p="$" data-s="M+">$60M+</b>
          <span>Volume processed</span>
        </div>
      </div>
    </div>

   
    <section class="alt">
      <div class="w">
        <p class="eb rv">Product engine</p>
        <h2 class="rv">Six pillars. One super-wallet.</h2>
        <p class="sub rv">Everything you need to move, spend, earn and live across borders.</p>

        <div class="grid bento">
          <RouterLink
            v-for="(pillar, i) in PRODUCTS"
            :key="pillar.id"
            class="c rv"
            :style="{ '--i': i }"
            :to="`/${pillar.id}`"
          >
            <div class="ic" :style="i === 0 ? 'background: #ffc700; color: #27053a' : ''">
              {{ pillar.icon }}
            </div>
            <h3>{{ pillar.name }}</h3>
            <p>{{ pillar.headline }}</p>
          </RouterLink>
        </div>
      </div>
    </section>

   
    <section class="ucs">
      <div class="w">
        <p class="eb rv">Use cases</p>
        <h2 class="rv">Built for how you live</h2>
        <p class="sub rv">Four real-world stories.</p>

        <div class="grid g4">
          <RouterLink
            v-for="(uc, i) in USE_CASES"
            :key="uc.id"
            class="c rv"
            :style="{ '--i': i }"
            :to="`/${uc.id}`"
          >
            <div style="font-size: 34px; margin-bottom: 8px">{{ uc.emoji }}</div>
            <h3>{{ uc.name }}</h3>
            <p>{{ uc.keyTools.join(' · ') }}</p>
          </RouterLink>
        </div>
      </div>
    </section>


    <section class="dk">
      <div class="w">
        <p class="eb rv">Security</p>
        <h2 class="rv">Built with institutional-grade security</h2>
        <p class="sub rv">Your money is protected at every layer.</p>

        <div class="grid g4">
          <div
            v-for="(sec, i) in SECURITY_PILLARS"
            :key="sec.title"
            class="c h rv"
            :style="{ '--i': i }"
          >
            <div class="ic">{{ i + 1 }}</div>
            <h3>{{ sec.title }}</h3>
            <p>{{ sec.description }}</p>
          </div>
        </div>
      </div>
    </section>


    <section>
      <div class="w">
        <p class="eb rv">Compare</p>
        <h2 class="rv">Why SwyChr wins</h2>
        <p class="sub rv">Traditional banks vs. legacy apps vs. the super-wallet.</p>

        <div class="tw rv">
          <table>
            <thead>
              <tr>
                <th>Features</th>
                <th>Traditional Banks</th>
                <th>Legacy Remittance Apps</th>
                <th>SwyChr Super-Wallet</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in comparisonRows" :key="row[0]">
                <td>{{ row[0] }}</td>
                <td>{{ row[1] }}</td>
                <td>{{ row[2] }}</td>
                <td>{{ row[3] }}</td>
              </tr>
            </tbody>
          </table>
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

.hero1 {
  padding: 70px 0 0;
  overflow: hidden;
}

.hero {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 40px;
  align-items: center;
  padding-bottom: 70px;
  position: relative;
  z-index: 1;
}

.store {
  background: #fff;
  color: var(--ink);
  padding: 10px 18px;
  border-radius: 12px;
  font-size: 12px;
  line-height: 1.25;
  text-decoration: none;
  transition: 0.25s;
}

.store:hover {
  transform: translateY(-3px);
}

.store b {
  display: block;
  font-size: 15px;
}

.qr-wrap {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: inherit;
}

.qr {
  width: 76px;
  height: 76px;
  padding: 6px;
  box-sizing: border-box;
  background: #ffffff;
  border-radius: 12px;
  display: block;
  object-fit: contain;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
}

.proof {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  margin-top: 30px;
  font-size: 13px;
  color: var(--mu);
}

.proof b {
  color: var(--tx);
  display: block;
  font-size: 19px;
}

.vis {
  position: relative;
  min-height: 430px;
  border-radius: 30px;
  background: linear-gradient(145deg, #8312aa, #3b0853);
  padding: 26px;
  color: #fff;
  box-shadow: 0 40px 80px -30px rgba(131, 18, 170, 0.8);
  background-size: 200% 200%;
  animation: gs 9s ease infinite;
}

.dash {
  background: rgba(255, 255, 255, 0.13);
  border: 1px solid rgba(255, 255, 255, 0.28);
  border-radius: 20px;
  padding: 18px;
}

.dash h3 {
  font-size: 32px;
  margin: 0;
}

.pills-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
}

.pill {
  display: inline-block;
  background: rgba(255, 255, 255, 0.18);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #fff;
  font: 600 12px 'Montserrat', sans-serif;
  border-radius: 999px;
  padding: 5px 12px;
  cursor: pointer;
  transition: 0.2s;
}

.pill:hover,
.pill.active {
  background: #fff;
  color: #27053a;
}

.card3d {
  margin: 22px 0 0 auto;
  width: 78%;
  aspect-ratio: 1.6;
  border-radius: 18px;
  background: linear-gradient(135deg, #150220, #440c64);
  padding: 16px;
  transform: rotate(-6deg);
  box-shadow: 0 24px 44px rgba(0, 0, 0, 0.45);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  font-size: 13px;
  animation: fl 6s ease-in-out infinite;
  border: 1px solid rgba(255, 255, 255, 0.12);
}

.toast {
  position: absolute;
  left: 18px;
  bottom: 18px;
  background: var(--gold);
  color: var(--ink);
  border-radius: 14px;
  padding: 11px 15px;
  font-size: 13px;
  font-weight: 700;
  animation: sl 0.8s 0.4s backwards;
}

.mq {
  overflow: hidden;
  border-top: 1px solid var(--bd);
  border-bottom: 1px solid var(--bd);
  padding: 16px 0;
  font-weight: 700;
  color: var(--mu);
}

.mq div {
  display: flex;
  gap: 44px;
  width: max-content;
  animation: mq 34s linear infinite;
  white-space: nowrap;
}

.mq span:nth-child(odd) {
  color: var(--gold);
}

.bento {
  grid-template-columns: repeat(6, 1fr);
}

.bento .c {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  min-height: 230px;
}

.bento .c:nth-child(1) {
  grid-column: span 4;
  background: linear-gradient(135deg, #8312aa, #3b0853);
  color: #fff;
  border: 0;
}

.bento .c:nth-child(1) p {
  color: #e8d3f1;
}

.bento .c:nth-child(6) {
  grid-column: span 6;
  min-height: 170px;
}

.bento .c:nth-child(n + 2):nth-child(-n + 5) {
  grid-column: span 2;
}

.ucs .c {
  border-top: 4px solid var(--v);
}

td:last-child,
th:last-child {
  background: rgba(131, 18, 170, 0.1);
  font-weight: 700;
}

/* Tablet & Mobile Responsive Rules */
@media (max-width: 960px) {
  .hero {
    grid-template-columns: 1fr;
    gap: 32px;
    padding-bottom: 52px;
  }

  .bento {
    grid-template-columns: repeat(2, 1fr);
  }

  .bento .c {
    grid-column: auto !important;
  }
}

@media (max-width: 640px) {
  .hero1 {
    padding-top: 42px;
  }

  .store {
    flex: 1 1 100%;
    text-align: center;
  }

  .qr,
  .qr-text {
    display: none;
  }

  .stats-band-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 24px 12px;
  }

  .bento {
    grid-template-columns: 1fr;
  }

  .vis {
    min-height: 360px;
    padding: 18px;
    border-radius: 22px;
  }

  .card3d {
    width: 92%;
    transform: rotate(-3deg);
  }

  .toast {
    left: 12px;
    bottom: 12px;
    font-size: 12px;
    padding: 9px 12px;
  }
}
</style>