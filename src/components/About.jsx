import useScrollAnimation from '../hooks/useScrollAnimation'

export default function About() {
    const imageRef = useScrollAnimation()
    const contentRef = useScrollAnimation()

    return (
        <section className="section about" id="about">
            <div className="container">
                <div className="about-grid">
                    <div className="about-image animate-on-scroll" ref={imageRef}>
                        <img src="/images/about-gym.png" alt="Ultimate Gym Interior" loading="lazy" />
                        <div className="about-image-badge">
                            <span className="badge-number">10+</span>
                            <span className="badge-text">Years of Excellence</span>
                        </div>
                    </div>
                    <div className="about-content animate-on-scroll" ref={contentRef}>
                        <div className="section-label">
                            <i className="fas fa-info-circle"></i> About Us
                        </div>
                        <h2 className="section-title">
                            More Than Just <span className="gradient-text">A Gym</span>
                        </h2>
                        <p className="about-text">
                            At Ultimate Gym, we believe fitness is a lifestyle, not a chore. Founded with a passion
                            for helping people achieve their best selves, we've grown into a community of dedicated
                            athletes, beginners, and everyone in between.
                        </p>
                        <p className="about-text">
                            Our state-of-the-art facility is designed to inspire and motivate. From the moment you
                            walk in, you'll feel the energy that drives thousands of members to push their limits
                            every single day.
                        </p>
                        <div className="about-features">
                            {[
                                {
                                    icon: 'fa-user-tie',
                                    title: 'Professional Trainers',
                                    desc: 'Certified experts who guide your journey',
                                },
                                {
                                    icon: 'fa-cogs',
                                    title: 'Modern Machines',
                                    desc: 'Latest equipment from top brands',
                                },
                                {
                                    icon: 'fa-users',
                                    title: 'Friendly Community',
                                    desc: 'Supportive & motivating environment',
                                },
                                {
                                    icon: 'fa-bullseye',
                                    title: 'Personal Training',
                                    desc: 'One-on-one customized programs',
                                },
                            ].map((f) => (
                                <div className="feature-item" key={f.icon}>
                                    <div className="feature-icon">
                                        <i className={`fas ${f.icon}`}></i>
                                    </div>
                                    <div>
                                        <strong>{f.title}</strong>
                                        <span>{f.desc}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
