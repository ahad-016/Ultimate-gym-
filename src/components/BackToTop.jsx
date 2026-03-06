import { useCallback } from 'react'
import useScrollPosition from '../hooks/useScrollPosition'

export default function BackToTop() {
    const scrollY = useScrollPosition()

    const handleClick = useCallback((e) => {
        e.preventDefault()
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }, [])

    return (
        <a
            href="#hero"
            className={`back-to-top${scrollY > 600 ? ' visible' : ''}`}
            id="backToTop"
            aria-label="Back to top"
            onClick={handleClick}
        >
            <i className="fas fa-arrow-up"></i>
        </a>
    )
}
