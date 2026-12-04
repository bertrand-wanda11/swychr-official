<script setup lang="ts">
import { useReveal } from '../composables/useReveal'
import CtaBanner from '../components/CtaBanner.vue'

useReveal()

const feeRows = [
  ['Internal P2P transfers', 'Free, zero markups', 'See in-app'],
  ['Virtual USD card', 'Shown at issuance', 'See in-app'],
  ['Virtual account collections', 'Shown in-app', 'See in-app'],
  ['Mobile Money & bank off-ramp', 'Shown before confirming', 'See in-app'],
  ['On-chain deposits & withdrawals', 'Network fee applies', 'See in-app'],
]
</script>

<template>
  <div>
    <section class="cream" style="padding: 84px 0">
      <div class="w">
        <p class="eb rv">Fees</p>
        <h1 class="rv">Fee schedule <span class="gv">&amp; limits</span></h1>
        <p class="lead rv">
          Transparent pricing. Final fees and limits are always shown in-app before you confirm.
        </p>

        <div class="tw rv">
          <table>
            <thead>
              <tr>
                <th>Service</th>
                <th>Cost</th>
                <th>Limits</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in feeRows" :key="row[0]">
                <td>{{ row[0] }}</td>
                <td>{{ row[1] }}</td>
                <td>{{ row[2] }}</td>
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
}
</style>