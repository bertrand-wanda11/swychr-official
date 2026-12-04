import { onMounted, onUnmounted } from 'vue'

export function useReveal() {
  let observer: IntersectionObserver | null = null

  onMounted(() => {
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
      { threshold: 0.12 },
    )

    document.querySelectorAll('.rv, [data-n]').forEach((el) => observer?.observe(el))
  })

  onUnmounted(() => {
    observer?.disconnect()
  })
}