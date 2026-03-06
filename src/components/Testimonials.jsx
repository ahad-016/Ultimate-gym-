import useScrollAnimation from '../hooks/useScrollAnimation'

const TESTIMONIALS = [
    {
        text: '"Ultimate Gym completely changed my life. I lost 30 pounds in 4 months with my personal trainer. The community here is incredibly supportive and motivating. Best decision I ever made!"',
        name: 'Mark Johnson',
        duration: 'Member for 2 years',
        image: '/images/testimonial-1.png',
        stars: 5,
    },
    {
        text: '"The trainers here are on another level. Sarah\'s CrossFit classes pushed me to my limits and beyond. I\'ve never felt stronger or more confident. This gym is worth every penny!"',
        name: 'Lisa Chen',
        duration: 'Member for 1 year',
        image: '/images/testimonial-2.png',
        stars: 5,
    },
    {
        text: '"As a beginner, I was nervous about joining a gym. But the team at Ultimate Gym made me feel so welcome. The personalized workout plan they created for me was perfect. Highly recommend!"',
        name: 'Alex Rivera',
        duration: 'Member for 6 months',
        image: '/images/testimonial-1.png',
        stars: 4.5,
    },
]

function TestimonialCard({ t }) {
    const ref = useScrollAnimation()
    const fullStars = Math.floor(t.stars)
    const hasHalf = t.stars % 1 !== 0

    return (
        <div className="testimonial-card animate-on-scroll" ref={ref}>
            <div className="testimonial-stars">
                {Array.from({ length: fullStars }).map((_, i) => (
                    <i key={i} className="fas fa-star"></i>
                ))}
                {hasHalf && <i className="fas fa-star-half-alt"></i>}
            </div>
            <p className="testimonial-text">{t.text}</p>
            <div className="testimonial-author">
                <img src={t.image} alt={t.name} loading="lazy" />
                <div>
                    <strong>{t.name}</strong>
                    <span>{t.duration}</span>
                </div>
            </div>
        </div>
    )
}

export default function Testimonials() {
    const headerRef = useScrollAnimation()

    return (
        <section className="section testimonials" id="testimonials">
            <div className="container">
                <div className="section-header animate-on-scroll" ref={headerRef}>
                    <div className="section-label">
                        <i className="fas fa-star"></i> Testimonials
                    </div>
                    <h2 className="section-title">
                        What Our Members <span className="gradient-text">Say</span>
                    </h2>
                    <p className="section-subtitle">
                        Real stories from real people who transformed their lives with Ultimate Gym.
                    </p>
                </div>
                <div className="testimonials-grid">
                    {TESTIMONIALS.map((t) => (
                        <TestimonialCard key={t.name} t={t} />
                    ))}
                </div>
            </div>
        </section>
    )
}
