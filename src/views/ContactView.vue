<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useReveal } from '../composables/useReveal'

useReveal()

const RECAPTCHA_SITE_KEY =
  window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? '6LehpSsuAAAAAEclTd_NesuZCevzqMMnSgdw6q_q'
    : '6LehpSsuAAAAAEcITd_NesuZCevzqMMnSgdw6q_q'
const captchaContainer = ref<HTMLElement | null>(null)
const captchaToken = ref('')
const honeypot = ref('')
const loading = ref(false)
const errorMsg = ref('')
const submitted = ref(false)

const form = reactive({
  name: '',
  email: '',
  phone: '',
  website: '',
  subject: '',
  message: '',
})

onMounted(() => {
  const renderCaptcha = () => {
const grecaptcha = (window as any).grecaptcha?.enterprise
    if (grecaptcha && grecaptcha.render && captchaContainer.value) {
      grecaptcha.render(captchaContainer.value, {
        sitekey: RECAPTCHA_SITE_KEY,
        callback: (token: string) => {
          captchaToken.value = token
          errorMsg.value = ''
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
  errorMsg.value = ''

  if (!form.name || !form.email || !form.phone || !form.subject || !form.message) {
    errorMsg.value = 'Please fill in all required fields (*).'
    return
  }

  if (!captchaToken.value) {
    errorMsg.value = 'Please verify that you are not a robot before submitting.'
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
        phone: form.phone,
        website: form.website,
        subject: form.subject,
        message: form.message,
      }),
    })

    if (response.ok) {
      submitted.value = true
      form.name = ''
      form.email = ''
      form.phone = ''
      form.website = ''
      form.subject = ''
      form.message = ''
      captchaToken.value = ''
    ;(window as any).grecaptcha?.enterprise?.reset()
    } else {
      errorMsg.value = 'Something went wrong. Please try again.'
    }
  } catch {
    errorMsg.value = 'Network error. Please try again later.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section class="cream" style="padding: 70px 0">
    <div class="w">
      <div class="ct rv">
        <h1>Get in touch</h1>
        <p class="lead">
          Explore our contact options, including phone numbers, email addresses, and a secure
          message form, to connect with our dedicated team of experts.
        </p>

        <form @submit.prevent="handleSubmit">
          <label for="cn">Name <b>*</b></label>
          <input id="cn" v-model.trim="form.name" type="text" placeholder="John Doe" required />

          <label for="ce">E-mail <b>*</b></label>
          <input
            id="ce"
            v-model.trim="form.email"
            type="email"
            placeholder="john@company.com"
            required
          />

          <label for="cph">Phone number <b>*</b></label>
          <input
            id="cph"
            v-model.trim="form.phone"
            type="tel"
            placeholder="+2507839939303"
            required
          />

          <label for="cw">Website</label>
          <input
            id="cw"
            v-model.trim="form.website"
            type="url"
            placeholder="https://yourcompany.com"
          />

          <label for="csb">Subject <b>*</b></label>
          <select id="csb" v-model="form.subject" required>
            <option value="">Choose your topic</option>
            <option>Payment Collection</option>
            <option>Payment Distribution</option>
            <option>Virtual Cards</option>
            <option>Airtime distribution</option>
            <option>Business Payment</option>
            <option>Others</option>
          </select>

          <label for="cm">Your message <b>*</b></label>
          <textarea
            id="cm"
            v-model.trim="form.message"
            rows="6"
            placeholder="Tell us how we can help..."
            required
          ></textarea>

          <!-- Honeypot field -->
          <input
            v-model="honeypot"
            type="text"
            name="company_website_fax"
            tabindex="-1"
            autocomplete="off"
            aria-hidden="true"
            style="position: absolute; left: -9999px; opacity: 0; pointer-events: none"
          />

          <div style="margin-top: 22px">
            <div ref="captchaContainer"></div>
          </div>

          <p
            v-if="errorMsg"
            style="color: #d92d20; font-weight: 600; font-size: 14px; margin-top: 12px"
            role="alert"
          >
            {{ errorMsg }}
          </p>

          <button class="btn sendb" type="submit" :disabled="loading">
            {{ loading ? 'Sending...' : '➤ Send Message' }}
          </button>

          <div
            v-if="submitted"
            style="
              margin-top: 18px;
              padding: 18px;
              border-radius: 16px;
              background: var(--sf);
              border: 1px solid var(--v);
            "
          >
            <b>Thank you for reaching out!</b>
            <p style="color: var(--mu); font-size: 14px; margin-top: 6px">
              Our dedicated team has received your inquiry and will contact you shortly.
            </p>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>

<style scoped>
.rv:not(.in) {
  opacity: 0;
}

.rv.in {
  animation: up 0.85s cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
}

.ct {
  max-width: 640px;
  margin: 0 auto;
  background: var(--bg);
  border: 1px solid var(--bd);
  border-radius: 32px;
  padding: 44px 40px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 30px 60px -34px rgba(131, 18, 170, 0.5);
}

.ct::before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 6px;
  background: linear-gradient(90deg, #8312aa, #ae65c8, #ffc700);
}

.ct h1 {
  text-align: center;
  font-size: clamp(30px, 4vw, 42px);
}

.ct .lead {
  text-align: center;
  font-size: 16px;
  margin: 0 auto 18px;
}

.ct label {
  display: block;
  text-align: center;
  font-weight: 700;
  font-size: 13px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  margin: 20px 0 8px;
}

.ct label b {
  color: #e11d48;
}

.ct input,
.ct select,
.ct textarea {
  width: 100%;
  padding: 16px 20px;
  border-radius: 18px;
  border: 1px solid var(--bd);
  background: var(--sf);
  color: var(--tx);
  font: 500 15px 'Montserrat', sans-serif;
  outline: none;
  transition: 0.2s;
}

.ct input:focus,
.ct select:focus,
.ct textarea:focus {
  border-color: var(--v);
  box-shadow: 0 0 0 4px rgba(131, 18, 170, 0.18);
  background: var(--bg);
}

.sendb {
  width: 100%;
  margin-top: 18px;
  padding: 17px;
  border-radius: 18px;
  font-size: 16px;
  background: linear-gradient(90deg, #8312aa, #ae65c8);
  color: #fff;
  border: 0;
  box-shadow: 0 16px 30px -14px rgba(131, 18, 170, 0.8);
}

.sendb:hover {
  box-shadow: 0 20px 34px -12px rgba(131, 18, 170, 0.9);
}

@media (max-width: 600px) {
  .ct {
    padding: 36px 22px;
  }
}
</style>