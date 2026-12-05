<script setup lang="ts">
import { useReveal } from '../composables/useReveal'
import CtaBanner from '../components/CtaBanner.vue'

useReveal()
</script>

<template>
  <div>
    <section class="dk" style="padding: 100px 0 80px; overflow: hidden">
      <div
        class="orb"
        style="width: 380px; height: 380px; background: #8312aa; right: -80px; top: -60px"
      ></div>
      <div class="w" style="position: relative">
        <p class="eb rv">About Swychr</p>
        <h1 class="rv" style="max-width: 860px">Financial freedom <span class="g">for all.</span></h1>
        <p class="lead rv">
          A consumer and digital-first e-wallet built for people moving money across emerging
          markets and beyond.
        </p>
      </div>
    </section>

    <div class="band">
      <div class="w grid g3">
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
      </div>
    </div>

    <section>
      <div class="w fnd">
        <div class="ph2 rv">
          <img src="/images/aaron-munga.jpg" alt="Aaron Munga, CEO of The SwyCh Group" />
        </div>
        <div>
          <p class="eb rv">A message from our founder</p>
          <h2 class="rv">Building a Board for the Next Billion</h2>
          <span class="qm rv">“</span>
          <p class="quote rv">
            The journey to connect Africa’s fragmented financial landscape requires more than just
            code; it requires institutional wisdom. Our board isn’t just a regulatory necessity;
            it’s our strategic compass.”
          </p>
          <p class="lead rv" style="font-size: 17px">
            “We have assembled a group of leaders who have scaled the continent’s largest
            telecommunications networks and navigated its most complex financial shifts. Together,
            we are building the bedrock for the next generation of global citizens.”
          </p>
          <div class="sig rv">
            <div>
              <b>Aaron Munga</b>
              <span style="color: var(--mu); font-size: 14px">CEO, The SwyCh Group.</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="alt">
      <div class="w">
        <p class="eb rv">Leadership</p>
        <h2 class="rv">Led by founders who have built at scale.</h2>
        <div class="grid g2" style="margin-top: 28px">
          <div class="c h rv">
            <div class="row" style="flex-wrap: nowrap; margin-bottom: 16px">
              <img class="av" src="/images/aaron-munga.jpg" alt="Aaron Munga" />
              <div>
                <h3>Aaron Munga</h3>
                <p style="color: var(--v); font-weight: 600">
                  Founder &amp; Chief Executive Officer
                </p>
              </div>
            </div>
            <p>
              Leads TSG’s six-product fintech ecosystem across Africa and global corridors.
              Alumnus of Oxford Brookes University and former founder of Jump the Q.
            </p>
            <ul class="ck">
              <li>35 Under 35 Innovator honoree, recognized by the U.S. Embassy in Cameroon</li>
              <li>Former founder of Jump the Q</li>
            </ul>
          </div>

          <div class="c h rv" style="--i: 1">
            <div class="row" style="flex-wrap: nowrap; margin-bottom: 16px">
              <img
                class="av"
                src="/images/harshit-sinha.jpg"
                alt="Harshit Sinha, Co-Founder & CTO"
              />
              <div>
                <h3>Harshit Sinha</h3>
                <p style="color: var(--v); font-weight: 600">
                  Co-Founder &amp; Chief Technology Officer
                </p>
              </div>
            </div>
            <p>
              Leads engineering and platform architecture across the ecosystem. Previously
              Co-Founder and CTO of Jump the Q.
            </p>
            <ul class="ck">
              <li>Graduate of the Indian Institute of Technology (IIT)</li>
              <li>Former engineer at Innovaccer and Innobins</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section>
      <div class="w">
        <p class="eb rv">Our dream team</p>
        <h2 class="rv">Powered by three hubs, one goal.</h2>
        <p class="sub rv">
          Beyond the boardroom, Swychr is powered by a dedicated team across our hubs in Delaware
          (USA), Buea (Cameroon), and Kigali (Rwanda). From our B2B Sales Leads to our Junior Web
          Developers, every member of the Swychr team is committed to one goal: financial freedom
          for all.
        </p>
        <div class="grid g3">
          <div class="c h hub rv">
            <span class="f">🇺🇸</span>
            <h3>Delaware</h3>
            <p>United States</p>
          </div>
          <div class="c h hub rv" style="--i: 1">
            <span class="f">🇨🇲</span>
            <h3>Buea</h3>
            <p>Cameroon</p>
          </div>
          <div class="c h hub rv" style="--i: 2">
            <span class="f">🇷🇼</span>
            <h3>Kigali</h3>
            <p>Rwanda</p>
          </div>
        </div>
        <div class="dtm rv">
          <span class="tag">B2B Sales Leads</span>
          <span class="tag">Junior Web Developers</span>
          <span class="tag">Engineering</span>
          <span class="tag">Support</span>
          <span class="tag">Compliance</span>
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

.fnd {
  display: grid;
  grid-template-columns: 0.72fr 1.28fr;
  gap: 64px;
  align-items: center;
}

.ph2 {
  position: relative;
  max-width: 340px;
  justify-self: center;
}

.ph2 img {
  width: 100%;
  border-radius: 32px;
  display: block;
  position: relative;
  z-index: 1;
  aspect-ratio: 1;
  object-fit: cover;
  object-position: top;
}

.ph2::before {
  content: '';
  position: absolute;
  inset: 18px 18px -18px -18px;
  border-radius: 32px;
  background: linear-gradient(135deg, #8312ae, var(--gold));
  animation: dr 14s ease-in-out infinite;
  transform-origin: center;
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

.sig {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 22px;
}

.sig b {
  display: block;
}

.av {
  width: 96px;
  height: 96px;
  border-radius: 50%;
  object-fit: cover;
  object-position: top;
  border: 4px solid var(--bd);
}

.hub {
  text-align: center;
}

.hub .f {
  font-size: 44px;
  display: block;
  margin-bottom: 8px;
}

.dtm {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 26px;
}

@media (max-width: 900px) {
  .fnd {
    grid-template-columns: 1fr;
    gap: 36px;
  }

  .ph2::before {
    inset: 10px -10px -10px 10px;
  }
}

@media (max-width: 520px) {
  .row {
    flex-wrap: wrap !important;
  }
}
</style>