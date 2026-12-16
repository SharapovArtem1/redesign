import type { Ref } from 'vue'

export function useScrollReveal(...groups: Readonly<Ref<HTMLElement | null>>[]) {
  let cleanup: (() => void) | undefined

  onMounted(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (preference.matches || !('IntersectionObserver' in window)) return

    const pending = new Set<HTMLElement>()
    const observed: HTMLElement[] = []
    const anchor = window.location.hash.slice(1)
    const anchorElement = anchor ? document.getElementById(anchor) : null

    function reveal(group: HTMLElement, animate: boolean) {
      if (!pending.delete(group) && animate) return
      observer.unobserve(group)
      group.dataset.revealState = animate ? 'playing' : 'visible'
    }

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.target instanceof HTMLElement) {
          reveal(entry.target, !preference.matches)
        }
      }
    })

    function showAll() {
      for (const group of observed) {
        reveal(group, false)
      }
    }

    function showOnFocus(event: FocusEvent) {
      const group = event.currentTarget
      if (group instanceof HTMLElement) {
        reveal(group, false)
      }
    }

    function onPreferenceChange(event: MediaQueryListEvent) {
      if (event.matches) showAll()
    }

    function onPageShow(event: PageTransitionEvent) {
      if (event.persisted) showAll()
    }

    for (const { value: group } of groups) {
      if (!group) continue
      if (group.contains(anchorElement)) {
        group.dataset.revealState = 'visible'
        continue
      }
      // CSS starts entrances above the fold. Only defer groups below the viewport.
      const belowFold = group.getBoundingClientRect().top >= window.innerHeight
      if (!belowFold && !group.classList.contains('motion-intro')) continue

      observed.push(group)
      group.addEventListener('focusin', showOnFocus)
      if (belowFold) {
        pending.add(group)
        group.dataset.revealState = 'pending'
        observer.observe(group)
      }
    }

    preference.addEventListener('change', onPreferenceChange)
    window.addEventListener('pageshow', onPageShow)

    cleanup = () => {
      showAll()
      observer.disconnect()
      for (const group of observed) group.removeEventListener('focusin', showOnFocus)
      preference.removeEventListener('change', onPreferenceChange)
      window.removeEventListener('pageshow', onPageShow)
    }
  })

  onBeforeUnmount(() => cleanup?.())
}
