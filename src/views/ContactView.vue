<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'

const RECAPTCHA_SITE_KEY = '6LehpSsuAAAAAEcITd_NesuZCevzqMMnSgdw6q_q'
const captchaContainer = ref<HTMLElement | null>(null)
const captchaToken = ref('')
const honeypot = ref('')
const loading = ref(false)

const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: '',
})

onMounted(() => {
  const renderCaptcha = () => {
    const grecaptcha = (window as any).grecaptcha
    if (grecaptcha && grecaptcha.render && captchaContainer.value) {
      grecaptcha.render(captchaContainer.value, {
        sitekey: RECAPTCHA_SITE_KEY,
        callback: (token: string) => {
          captchaToken.value = token
        },
        'expired-callback': () => {
          captchaToken.value = ''
        },
      })
    } else {
      setTimeout(renderCaptcha, 300)
    }
  }
  renderCaptcha()
})

const handleSubmit = async () => {
  if (honeypot.value) return

  if (!captchaToken.value) {
    alert('Please verify that you are not a robot before submitting.')
    return
  }

  loading.value = true
  try {
    const response = await fetch('https://formsubmit.co/ajax/b2bclientleads@swychr.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: form.name,
        email: form.email,
        subject: form.subject,
        message: form.message,
      }),
    })

    if (response.ok) {
      alert('Thank you for reaching out! We will contact you shortly.')
      form.name = ''
      form.email = ''
      form.subject = ''
      form.message = ''
      captchaToken.value = ''
      ;(window as any).grecaptcha?.reset()
    } else {
      alert('Something went wrong. Please try again.')
    }
  } catch {
    alert('Network error. Please try again later.')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section class="container contact-section">
    <h1>Contact Us</h1>
    <form @submit.prevent="handleSubmit" class="contact-form">
      <input v-model="form.name" type="text" placeholder="Full Name" required />
      <input v-model="form.email" type="email" placeholder="Work Email" required />
      <input v-model="form.subject" type="text" placeholder="Subject" required />
      <textarea v-model="form.message" rows="5" placeholder="How can we help?" required></textarea>

      <input
        v-model="honeypot"
        type="text"
        name="company_website_fax"
        tabindex="-1"
        autocomplete="off"
        aria-hidden="true"
        style="position: absolute; left: -9999px; opacity: 0; pointer-events: none"
      />

      <div ref="captchaContainer"></div>

      <button type="submit" :disabled="loading">
        {{ loading ? 'Sending...' : 'Send Message' }}
      </button>
    </form>
  </section>
</template>