import { useEffect, useRef, useCallback } from 'react'
import useScrollAnimation from '../hooks/useScrollAnimation'

export default function Hero() {
    const badgeRef = useScrollAnimation()
    const titleRef = useScrollAnimation()
    const subtitleRef = useScrollAnimation()
    const ctaRef = useScrollAnimation()
    const statsRef = useScrollAnimation()
    const particleRef = useRef(null)

    // Particle system
    useEffect(() => {
        const container = particleRef.current
        if (!container) return

        // Add particle keyframe
        const style = document.createElement('style')
        style.textContent = `
      @keyframes float-particle {
        0%, 100% { transform: translateY(0) translateX(0); opacity: 0; }
        10% { opacity: 0.8; }
        90% { opacity: 0.8; }
        50% { transform: translateY(-80px) translateX(20px); }
      }
    `
        document.head.appendChild(style)

        function createParticle() {
            if (container.children.length > 30) return
            const particle = document.createElement('div')
            const size = Math.random() * 3 + 1
            particle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: rgba(230, 57, 70, ${Math.random() * 0.4 + 0.1});
        border-radius: 50%;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        pointer-events: none;
        animation: float-particle ${Math.random() * 5 + 4}s ease-in-out infinite;
      `
            container.appendChild(particle)
            setTimeout(() => particle.remove(), 9000)
        }

        for (let i = 0; i < 15; i++) createParticle()
        const interval = setInterval(createParticle, 1000)

        return () => {
            clearInterval(interval)
            style.remove()
        }
    }, [])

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
        <section className="hero" id="hero">
            <div className="hero-overlay"></div>
            <div className="hero-particles" ref={particleRef} id="heroParticles"></div>
            <div className="hero-content">
                <div className="hero-badge animate-on-scroll" ref={badgeRef}>
                    <i className="fas fa-fire"></i>
                    <span>#1 Premium Fitness Center</span>
                </div>
                <h1 className="hero-title animate-on-scroll" ref={titleRef}>
                    Transform Your Body<br />
                    <span className="gradient-text">With The Best Gym</span>
                </h1>
                <p className="hero-subtitle animate-on-scroll" ref={subtitleRef}>
                    Unleash your potential with world-class trainers, cutting-edge equipment, and a community
                    that pushes you beyond your limits. Your transformation starts here.
                </p>
                <div className="hero-cta animate-on-scroll" ref={ctaRef}>
                    <a href="#contact" className="btn btn-primary btn-glow" onClick={(e) => handleClick(e, '#contact')}>
                        <i className="fas fa-bolt"></i> Start Free Trial
                    </a>
                    <a href="#plans" className="btn btn-outline" onClick={(e) => handleClick(e, '#plans')}>
                        <i className="fas fa-crown"></i> View Membership Plans
                    </a>
                </div>
                <div className="hero-stats animate-on-scroll" ref={statsRef}>
                    <div className="stat-item">
                        <div className="stat-icon"><i className="fas fa-award"></i></div>
                        <div className="stat-info">
                            <strong>Certified Trainers</strong>
                            <span>Expert-led sessions</span>
                        </div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-icon"><i className="fas fa-dumbbell"></i></div>
                        <div className="stat-info">
                            <strong>Modern Equipment</strong>
                            <span>State-of-the-art gear</span>
                        </div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-icon"><i className="fas fa-clipboard-list"></i></div>
                        <div className="stat-info">
                            <strong>Personalized Plans</strong>
                            <span>Tailored to your goals</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="hero-scroll">
                <a href="#about" onClick={(e) => handleClick(e, '#about')}>
                    <i className="fas fa-chevron-down"></i>
                </a>
            </div>
        </section>
    )
}
