import { useCallback } from 'react'
import useScrollAnimation from '../hooks/useScrollAnimation'

const PLANS = [
    {
        name: 'Basic',
        price: 29,
        featured: false,
        features: [
            { text: 'Access to gym floor', included: true },
            { text: 'Locker room access', included: true },
            { text: '2 group classes/week', included: true },
            { text: 'Basic fitness assessment', included: true },
            { text: 'Personal trainer', included: false },
            { text: 'Nutrition plan', included: false },
            { text: 'Spa & sauna access', included: false },
        ],
    },
    {
        name: 'Pro',
        price: 59,
        featured: true,
        badge: 'Most Popular',
        features: [
            { text: 'Full gym access', included: true },
            { text: 'Locker room & showers', included: true },
            { text: 'Unlimited group classes', included: true },
            { text: 'Detailed fitness assessment', included: true },
            { text: '2 PT sessions/month', included: true },
            { text: 'Basic nutrition guidance', included: true },
            { text: 'Spa & sauna access', included: false },
        ],
    },
    {
        name: 'Premium',
        price: 99,
        featured: false,
        features: [
            { text: '24/7 full gym access', included: true },
            { text: 'Premium locker room', included: true },
            { text: 'Unlimited all classes', included: true },
            { text: 'Advanced body analysis', included: true },
            { text: '8 PT sessions/month', included: true },
            { text: 'Custom nutrition plan', included: true },
            { text: 'Spa & sauna access', included: true },
        ],
    },
]

function PlanCard({ plan }) {
    const ref = useScrollAnimation()

    const handleMouseMove = useCallback(
        (e) => {
            const card = e.currentTarget
            const rect = card.getBoundingClientRect()
            const x = e.clientX - rect.left
            const y = e.clientY - rect.top
            const centerX = rect.width / 2
            const centerY = rect.height / 2
            const rotateX = (y - centerY) / 20
            const rotateY = (centerX - x) / 20
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)${plan.featured ? ' scale(1.05)' : ''
                }`
        },
        [plan.featured]
    )

    const handleMouseLeave = useCallback(
        (e) => {
            e.currentTarget.style.transform = plan.featured ? 'scale(1.05)' : ''
        },
        [plan.featured]
    )

    const handleClick = useCallback((e) => {
        e.preventDefault()
        const target = document.querySelector('#contact')
        if (target) {
            const navHeight = parseInt(
                getComputedStyle(document.documentElement).getPropertyValue('--nav-height')
            )
            window.scrollTo({ top: target.offsetTop - navHeight, behavior: 'smooth' })
        }
    }, [])

    return (
        <div
            className={`plan-card${plan.featured ? ' featured' : ''} animate-on-scroll`}
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            {plan.badge && <div className="plan-badge">{plan.badge}</div>}
            <div className="plan-header">
                <span className="plan-name">{plan.name}</span>
                <div className="plan-price">
                    <span className="currency">$</span>
                    <span className="amount">{plan.price}</span>
                    <span className="period">/month</span>
                </div>
            </div>
            <ul className="plan-features">
                {plan.features.map((f, i) => (
                    <li key={i} className={f.included ? '' : 'disabled'}>
                        <i className={`fas ${f.included ? 'fa-check' : 'fa-times'}`}></i>
                        {f.text}
                    </li>
                ))}
            </ul>
            <a
                href="#contact"
                className={`btn ${plan.featured ? 'btn-primary btn-glow' : 'btn-outline'} btn-full`}
                onClick={handleClick}
            >
                Join Now
            </a>
        </div>
    )
}

export default function Plans() {
    const headerRef = useScrollAnimation()

    return (
        <section className="section plans" id="plans">
            <div className="container">
                <div className="section-header animate-on-scroll" ref={headerRef}>
                    <div className="section-label">
                        <i className="fas fa-crown"></i> Membership Plans
                    </div>
                    <h2 className="section-title">
                        Choose Your <span className="gradient-text">Perfect Plan</span>
                    </h2>
                    <p className="section-subtitle">
                        Flexible membership options designed to match your fitness goals and budget.
                    </p>
                </div>
                <div className="plans-grid">
                    {PLANS.map((plan) => (
                        <PlanCard key={plan.name} plan={plan} />
                    ))}
                </div>
            </div>
        </section>
    )
}
