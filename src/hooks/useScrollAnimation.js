import { useEffect, useRef } from 'react'

export default function useScrollAnimation(options = {}) {
    const ref = useRef(null)

    useEffect(() => {
        const el = ref.current
        if (!el) return

        if (!('IntersectionObserver' in window)) {
            el.classList.add('animated')
            return
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animated')
                        observer.unobserve(entry.target)
                    }
                })
            },
            {
                threshold: options.threshold || 0.05,
                rootMargin: options.rootMargin || '0px 0px -20px 0px',
            }
        )

        observer.observe(el)

        // Fallback: ensure elements in viewport are visible
        const timeout = setTimeout(() => {
            const rect = el.getBoundingClientRect()
            if (rect.top < window.innerHeight) {
                el.classList.add('animated')
            }
        }, 300)

        return () => {
            observer.disconnect()
            clearTimeout(timeout)
        }
    }, [options.threshold, options.rootMargin])

    return ref
}
