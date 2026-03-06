import useScrollAnimation from '../hooks/useScrollAnimation'

const TRAINERS = [
    {
        name: 'James Rodriguez',
        role: 'Strength & Conditioning',
        exp: '8+ Years Experience',
        image: '/images/trainer-1.png',
    },
    {
        name: 'Sarah Mitchell',
        role: 'HIIT & CrossFit',
        exp: '6+ Years Experience',
        image: '/images/trainer-2.png',
    },
    {
        name: 'David Chen',
        role: 'Personal Training',
        exp: '10+ Years Experience',
        image: '/images/trainer-3.png',
    },
    {
        name: 'Emily Torres',
        role: 'Yoga & Flexibility',
        exp: '7+ Years Experience',
        image: '/images/trainer-4.png',
    },
]

function TrainerCard({ trainer }) {
    const ref = useScrollAnimation()

    return (
        <div className="trainer-card animate-on-scroll" ref={ref}>
            <div className="trainer-image">
                <img src={trainer.image} alt={trainer.name} loading="lazy" />
                <div className="trainer-overlay">
                    <div className="trainer-social">
                        <a href="#"><i className="fab fa-instagram"></i></a>
                        <a href="#"><i className="fab fa-twitter"></i></a>
                        <a href="#"><i className="fab fa-linkedin"></i></a>
                    </div>
                </div>
            </div>
            <div className="trainer-info">
                <h3>{trainer.name}</h3>
                <span className="trainer-role">{trainer.role}</span>
                <span className="trainer-exp">
                    <i className="fas fa-medal"></i> {trainer.exp}
                </span>
            </div>
        </div>
    )
}

export default function Trainers() {
    const headerRef = useScrollAnimation()

    return (
        <section className="section trainers" id="trainers">
            <div className="container">
                <div className="section-header animate-on-scroll" ref={headerRef}>
                    <div className="section-label">
                        <i className="fas fa-users"></i> Our Trainers
                    </div>
                    <h2 className="section-title">
                        Meet Our <span className="gradient-text">Expert Team</span>
                    </h2>
                    <p className="section-subtitle">
                        Our certified professionals are dedicated to helping you reach your fitness goals.
                    </p>
                </div>
                <div className="trainers-grid">
                    {TRAINERS.map((trainer) => (
                        <TrainerCard key={trainer.name} trainer={trainer} />
                    ))}
                </div>
            </div>
        </section>
    )
}
