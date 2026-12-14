import { onMounted, onUnmounted, watch, nextTick } from 'vue'
import { useRoute } from 'vue-router'

export function useReveal() {
  const route = useRoute()
  let observer: IntersectionObserver | null = null
  let fallbackTimer: number | null = null

  const observeElements = () => {
    observer?.disconnect()
    if (fallbackTimer) window.clearTimeout(fallbackTimer)

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const el = entry.target as HTMLElement
          observer?.unobserve(el)

          if (el.dataset.n) {
            const target = Number(el.dataset.n)
            const prefix = el.dataset.p || ''
            const suffix = el.dataset.s || ''
            const start = performance.now()

            const tick = (now: number) => {
              const progress = Math.min(1, (now - start) / 1500)
              const value = Math.round(target * (1 - Math.pow(1 - progress, 3)))
              el.textContent = `${prefix}${value.toLocaleString('en-US')}${suffix}`
              if (progress < 1) requestAnimationFrame(tick)
            }
            requestAnimationFrame(tick)
          } else {
            el.classList.add('in')
          }
        })
      },
      { threshold: 0.01, rootMargin: '0px 0px -20px 0px' },
    )

    document.querySelectorAll('.rv:not(.in), [data-n]').forEach((el) => {
      observer?.observe(el)
    })

  
    fallbackTimer = window.setTimeout(() => {
      document.querySelectorAll('.rv:not(.in)').forEach((el) => {
        el.classList.add('in')
      })
    }, 800)
  }

  onMounted(() => {
    nextTick(observeElements)
  })

  watch(
    () => route.fullPath,
    () => {
      nextTick(observeElements)
    },
  )

  onUnmounted(() => {
    observer?.disconnect()
    if (fallbackTimer) window.clearTimeout(fallbackTimer)
  })
}