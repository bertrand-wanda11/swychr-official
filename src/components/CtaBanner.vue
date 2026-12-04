<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <section>
    <div class="w">
      <div class="cta">
        <h2>Ready to Experience Borderless Finance?</h2>
        <p>
          Join 70,000+ ambitious individuals and global digital businesses who trust Swychr to move,
          spend, and grow their money without boundaries.
        </p>
      <div class="row">
  <a
    class="btn p"
    href="https://apps.apple.com/ae/app/swychr/id1586029318"
    target="_blank"
    rel="noopener noreferrer"
  >
    Download on the App Store
  </a>
  <a
    class="btn o"
    href="https://play.google.com/store/apps/details?id=com.innobins.jtqwallet"
    target="_blank"
    rel="noopener noreferrer"
  >
    Get it on Google Play
  </a>
  <a
    class="btn o"
    href="https://app.swychr.com"
    target="_blank"
    rel="noopener noreferrer"
  >
    Open Web App in Browser
  </a>
</div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cta {
  border-radius: 32px;
  background: linear-gradient(120deg, #8312aa, #27053a, #8312aa);
  background-size: 200% 200%;
  animation: gs 10s ease infinite;
  color: #fff;
  padding: 60px 28px;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.cta p {
  color: #e8d3f1;
  max-width: 580px;
  margin: 0 auto 24px;
}

.cta .row {
  justify-content: center;
}
</style>