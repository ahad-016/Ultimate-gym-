import { useState, useEffect, useRef, useCallback } from 'react'
import useScrollPosition from '../hooks/useScrollPosition'

const NAV_LINKS = [
    { href: '#hero', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#plans', label: 'Plans' },
    { href: '#trainers', label: 'Trainers' },
    { href: '#classes', label: 'Classes' },
    { href: '#testimonials', label: 'Reviews' },
    { href: '#gallery', label: 'Gallery' },
    { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
    const scrollY = useScrollPosition()
    const [menuOpen, setMenuOpen] = useState(false)
    const [activeLink, setActiveLink] = useState('#hero')
    const menuRef = useRef(null)
    const hamburgerRef = useRef(null)

    // Scroll-based active link
    useEffect(() => {
        const sections = document.querySelectorAll('section[id]')
        const scrollPosition = scrollY + 200

        sections.forEach((section) => {
            const sectionTop = section.offsetTop
            const sectionHeight = section.offsetHeight
            const sectionId = section.getAttribute('id')

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                setActiveLink(`#${sectionId}`)
            }
        })
    }, [scrollY])

    // Close on outside click
    useEffect(() => {
        const handleClick = (e) => {
            if (
                menuRef.current &&
                !menuRef.current.contains(e.target) &&
                hamburgerRef.current &&
                !hamburgerRef.current.contains(e.target) &&
                menuOpen
            ) {
                setMenuOpen(false)
                document.body.style.overflow = ''
            }
        }
        document.addEventListener('click', handleClick)
        return () => document.removeEventListener('click', handleClick)
    }, [menuOpen])

    const toggleMenu = useCallback(() => {
        setMenuOpen((prev) => {
            document.body.style.overflow = !prev ? 'hidden' : ''
            return !prev
        })
    }, [])

    const handleLinkClick = useCallback(
        (e, href) => {
            e.preventDefault()
            setMenuOpen(false)
            document.body.style.overflow = ''

            const target = document.querySelector(href)
            if (target) {
                const navHeight = parseInt(
                    getComputedStyle(document.documentElement).getPropertyValue('--nav-height')
                )
                window.scrollTo({
                    top: target.offsetTop - navHeight,
                    behavior: 'smooth',
                })
            }
        },
        []
    )

    return (
        <nav className={`navbar${scrollY > 50 ? ' scrolled' : ''}`} id="navbar">
            <div className="nav-container">
                <a href="#hero" className="nav-logo" onClick={(e) => handleLinkClick(e, '#hero')}>
                    <i className="fas fa-dumbbell"></i>
                    <span>ULTIMATE<strong>GYM</strong></span>
                </a>
                <ul className={`nav-menu${menuOpen ? ' active' : ''}`} id="navMenu" ref={menuRef}>
                    {NAV_LINKS.map(({ href, label }) => (
                        <li key={href}>
                            <a
                                href={href}
                                className={`nav-link${activeLink === href ? ' active' : ''}`}
                                onClick={(e) => handleLinkClick(e, href)}
                            >
                                {label}
                            </a>
                        </li>
                    ))}
                </ul>
                <a href="#contact" className="nav-cta" onClick={(e) => handleLinkClick(e, '#contact')}>
                    Join Now
                </a>
                <button
                    className={`hamburger${menuOpen ? ' active' : ''}`}
                    id="hamburger"
                    aria-label="Toggle navigation"
                    onClick={toggleMenu}
                    ref={hamburgerRef}
                >
                    <span className="bar"></span>
                    <span className="bar"></span>
                    <span className="bar"></span>
                </button>
            </div>
        </nav>
    )
}
