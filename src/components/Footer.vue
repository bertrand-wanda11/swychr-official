<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { FOOTER_COLUMNS } from '../data/swychrData'
</script>

<template>
  <footer class="dk">
    <div class="w">
      <RouterLink class="logo" to="/">
        <img alt="SwyChr" src="/images/logo-white.png" />
      </RouterLink>

      <div class="fc">
        <div v-for="col in FOOTER_COLUMNS" :key="col.heading">
          <h4>{{ col.heading }}</h4>
          <template v-for="link in col.links" :key="link.label">
            <a
              v-if="'href' in link"
              :href="link.href"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ link.label }}
            </a>
            <RouterLink v-else :to="link.to">
              {{ link.label }}
            </RouterLink>
          </template>
        </div>
      </div>

      <p>
        SwyChr is a consumer technology product powered by The SwyCh Group Inc. (TSG). Visit
        <a
          href="https://theswychgroup.io"
          target="_blank"
          rel="noopener noreferrer"
          style="color: var(--gold)"
        >
          TheSwyChgroup.io ↗
        </a>
      </p>
    <div class="legal-disclosure" style="margin-top: 18px; padding-top: 16px; border-top: 1px solid rgba(255,255,255,0.12); font-size: 12.5px; line-height: 1.65; color: rgba(255,255,255,0.75);">
  <h4 style="color: #ffffff; font-size: 13px; font-weight: 600; margin-bottom: 8px;">Legal &amp; Regulatory Disclosure</h4>

  <p style="margin-bottom: 10px;">
    <strong>SwyChr</strong> (<a href="https://www.swychr.com" target="_blank" rel="noopener noreferrer" style="color: var(--gold);">www.swychr.com</a>) is a financial technology platform operated by <strong>Swychr Technology Africa Limited</strong> (Registration No. RCCM: <span style="color: #4ade80;">TPPRR/RC/BUA/2022/B/099</span>), registered at Mayor Street, Molyko, Buea, South West Region, Republic of Cameroon.
  </p>

  <p style="margin-bottom: 10px;">
    Swychr Technology Africa Limited is strictly a <strong>technology company</strong> and software provider, it is <strong>not</strong> a bank, electronic money issuer, money transmitter, virtual asset service provider (VASP), or licensed financial institution.
  </p>

  <p style="margin-bottom: 10px;">
    All regulated financial, payment, and digital asset services accessible through the Swychr platform, including <strong>stablecoin wallet and P2P transfers, local currency on-ramping and off-ramping via mobile money and bank transfers across Africa, EUR/USD and multi-currency virtual accounts, virtual cards, Web3/crypto transactions, cross-border bill payments, mobile top-ups across 125+ countries, gift cards, and eSIM services</strong>, are provided directly by <strong>independent, duly licensed and regulated third-party partners</strong> through secure API integrations.
  </p>

  <p style="margin-bottom: 10px;">
    Swychr Technology Africa Limited acts solely as the technology interface connecting users to these licensed providers and does not hold, custody, manage, or issue customer fiat deposits, e-money, or digital assets in its own capacity. Availability of specific products, currencies, and corridors depends on jurisdictional eligibility and successful completion of partner KYC/KYB and AML/CFT verification requirements.
  </p>

  <p style="margin-bottom: 14px;">
    Nothing on this website constitutes financial, legal, tax, or investment advice. Use of the Swychr platform is subject to our Terms of Service, Privacy Policy, and applicable partner terms.
  </p>

  <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; margin-top: 14px;">
    <img src="/images/CFIA.jpg" alt="CFIA Corporate Member" style="height: 44px; width: auto; border-radius: 6px;" />
    <span style="font-size: 12px; color: rgba(255,255,255,0.6);">© 2026 SwyChr. All rights reserved.</span>
  </div>
</div>
    </div>
  </footer>
</template>

<style scoped>
footer {
  padding: 64px 0 32px;
  font-size: 14px;
  color: var(--mu);
}

.logo {
  display: inline-flex;
  align-items: center;
  text-decoration: none;
}

.logo img {
  height: 30px;
  width: auto;
  display: block;
}

.fc {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 28px;
  margin: 28px 0;
}

.fc h4 {
  color: #fff;
  margin-bottom: 12px;
  font-size: 14px;
}

.fc a {
  display: block;
  color: var(--mu);
  text-decoration: none;
  margin-bottom: 8px;
  transition: 0.2s;
}

.fc a:hover {
  color: var(--gold);
  transform: translateX(4px);
}

@media (max-width: 900px) {
  .fc {
    grid-template-columns: 1fr;
  }
}
</style>