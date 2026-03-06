import { useCallback } from 'react'

const QUICK_LINKS = [
    { href: '#about', label: 'About Us' },
    { href: '#plans', label: 'Membership Plans' },
    { href: '#trainers', label: 'Our Trainers' },
    { href: '#classes', label: 'Classes' },
    { href: '#gallery', label: 'Gallery' },
]

const PROGRAMS = [
    { href: '#classes', label: 'Weight Training' },
    { href: '#classes', label: 'CrossFit' },
    { href: '#classes', label: 'Yoga' },
    { href: '#classes', label: 'Cardio' },
    { href: '#classes', label: 'Zumba' },
]

export default function Footer() {
    const handleClick = useCallback((e, href) => {
        e.preventDefault()
        const target = document.querySelector(href)
        if (target) {
            const navHeight = parseInt(
                getComputedStyle(document.documentElement).getPropertyValue('--nav-height')
            )
            window.scrollTo({ top: target.offsetTop - navHeight, behavior: 'smooth' })
        }
    }, [])

    return (
        <footer className="footer" id="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <a href="#hero" className="footer-logo" onClick={(e) => handleClick(e, '#hero')}>
                            <i className="fas fa-dumbbell"></i>
                            <span>ULTIMATE<strong>GYM</strong></span>
                        </a>
                        <p>
                            Transform your body, elevate your mind, and join a community that pushes you beyond
                            your limits.
                        </p>
                        <div className="footer-social">
                            <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
                            <a href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
                            <a href="#" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
                            <a href="#" aria-label="YouTube"><i className="fab fa-youtube"></i></a>
                            <a href="#" aria-label="TikTok"><i className="fab fa-tiktok"></i></a>
                        </div>
                    </div>
                    <div className="footer-links">
                        <h4>Quick Links</h4>
                        <ul>
                            {QUICK_LINKS.map((link) => (
                                <li key={link.label}>
                                    <a href={link.href} onClick={(e) => handleClick(e, link.href)}>
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="footer-links">
                        <h4>Programs</h4>
                        <ul>
                            {PROGRAMS.map((link) => (
                                <li key={link.label}>
                                    <a href={link.href} onClick={(e) => handleClick(e, link.href)}>
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="footer-contact">
                        <h4>Contact Info</h4>
                        <ul>
                            <li><i className="fas fa-map-marker-alt"></i> 123 Fitness Ave, Downtown</li>
                            <li><i className="fas fa-phone-alt"></i> +1 (555) 123-4567</li>
                            <li><i className="fas fa-envelope"></i> info@ultimategym.com</li>
                            <li><i className="fas fa-clock"></i> Mon-Fri: 5AM - 11PM</li>
                        </ul>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>
                        &copy; 2026 Ultimate Gym. All Rights Reserved. | Designed with{' '}
                        <i className="fas fa-heart" style={{ color: '#e63946' }}></i>
                    </p>
                </div>
            </div>
        </footer>
    )
}
