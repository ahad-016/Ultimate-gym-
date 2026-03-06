import useScrollAnimation from '../hooks/useScrollAnimation'

const CLASSES = [
    {
        name: 'Weight Training',
        tag: 'Strength',
        image: '/images/class-weight.png',
        desc: 'Build muscle, increase strength, and sculpt your physique with expert-guided weight training programs.',
    },
    {
        name: 'CrossFit',
        tag: 'High Intensity',
        image: '/images/class-crossfit.png',
        desc: 'Push your limits with functional movements at high intensity. Build endurance and mental toughness.',
    },
    {
        name: 'Yoga',
        tag: 'Mind & Body',
        image: '/images/class-yoga.png',
        desc: 'Find balance and flexibility through guided yoga sessions that calm the mind and strengthen the body.',
    },
    {
        name: 'Cardio',
        tag: 'Endurance',
        image: '/images/class-cardio.png',
        desc: 'Burn calories, boost stamina, and improve cardiovascular health with our dynamic cardio sessions.',
    },
    {
        name: 'Zumba',
        tag: 'Dance Fitness',
        image: '/images/class-zumba.png',
        desc: 'Dance your way to fitness with high-energy Zumba classes that make working out feel like a party.',
    },
]

function ClassCard({ classItem }) {
    const ref = useScrollAnimation()

    return (
        <div className="class-card animate-on-scroll" ref={ref}>
            <div className="class-image">
                <img src={classItem.image} alt={classItem.name} loading="lazy" />
                <div className="class-overlay">
                    <span className="class-tag">{classItem.tag}</span>
                </div>
            </div>
            <div className="class-info">
                <h3>{classItem.name}</h3>
                <p>{classItem.desc}</p>
            </div>
        </div>
    )
}

export default function Classes() {
    const headerRef = useScrollAnimation()

    return (
        <section className="section classes" id="classes">
            <div className="container">
                <div className="section-header animate-on-scroll" ref={headerRef}>
                    <div className="section-label">
                        <i className="fas fa-fire-alt"></i> Our Programs
                    </div>
                    <h2 className="section-title">
                        Explore Our <span className="gradient-text">Classes</span>
                    </h2>
                    <p className="section-subtitle">
                        From high-intensity training to mindful yoga — find the class that fits your vibe.
                    </p>
                </div>
                <div className="classes-grid">
                    {CLASSES.map((classItem) => (
                        <ClassCard key={classItem.name} classItem={classItem} />
                    ))}
                </div>
            </div>
        </section>
    )
}
