import { useState, useCallback } from 'react'
import useScrollAnimation from '../hooks/useScrollAnimation'

export default function Contact() {
    const infoRef = useScrollAnimation()
    const formRef = useScrollAnimation()
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        fitnessGoal: '',
        message: '',
    })
    const [submitting, setSubmitting] = useState(false)
    const [showToast, setShowToast] = useState(false)

    const handleChange = useCallback((e) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }, [])

    const handleSubmit = useCallback(
        (e) => {
            e.preventDefault()
            if (!formData.fullName || !formData.email || !formData.phone || !formData.fitnessGoal) return

            setSubmitting(true)

            setTimeout(() => {
                console.log('Form submitted:', formData)
                setFormData({ fullName: '', email: '', phone: '', fitnessGoal: '', message: '' })
                setSubmitting(false)
                setShowToast(true)
                setTimeout(() => setShowToast(false), 5000)
            }, 1500)
        },
        [formData]
    )

    return (
        <>
            <section className="section contact" id="contact">
                <div className="container">
                    <div className="contact-grid">
                        <div className="contact-info animate-on-scroll" ref={infoRef}>
                            <div className="section-label">
                                <i className="fas fa-envelope"></i> Get In Touch
                            </div>
                            <h2 className="section-title">
                                Start Your Fitness<br />
                                <span className="gradient-text">Journey Today</span>
                            </h2>
                            <p className="contact-text">
                                Ready to transform your body and mind? Fill out the form and our team will get back
                                to you within 24 hours with a personalized plan.
                            </p>
                            <div className="contact-details">
                                <div className="contact-item">
                                    <div className="contact-icon"><i className="fas fa-map-marker-alt"></i></div>
                                    <div>
                                        <strong>Our Location</strong>
                                        <span>123 Fitness Avenue, Downtown, City 10001</span>
                                    </div>
                                </div>
                                <div className="contact-item">
                                    <div className="contact-icon"><i className="fas fa-phone-alt"></i></div>
                                    <div>
                                        <strong>Phone Number</strong>
                                        <span>+1 (555) 123-4567</span>
                                    </div>
                                </div>
                                <div className="contact-item">
                                    <div className="contact-icon"><i className="fas fa-envelope"></i></div>
                                    <div>
                                        <strong>Email Address</strong>
                                        <span>info@ultimategym.com</span>
                                    </div>
                                </div>
                                <div className="contact-item">
                                    <div className="contact-icon"><i className="fas fa-clock"></i></div>
                                    <div>
                                        <strong>Opening Hours</strong>
                                        <span>Mon-Fri: 5AM - 11PM | Sat-Sun: 6AM - 9PM</span>
                                    </div>
                                </div>
                            </div>
                            <a href="https://wa.me/15551234567" target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                                <i className="fab fa-whatsapp"></i> Chat on WhatsApp
                            </a>
                        </div>
                        <div className="contact-form-wrapper animate-on-scroll" ref={formRef}>
                            <form className="contact-form" id="contactForm" onSubmit={handleSubmit}>
                                <h3>Get Your Free Trial</h3>
                                <div className="form-group">
                                    <label htmlFor="fullName">Full Name</label>
                                    <input
                                        type="text" id="fullName" name="fullName"
                                        placeholder="John Doe" required
                                        value={formData.fullName} onChange={handleChange}
                                    />
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label htmlFor="email">Email</label>
                                        <input
                                            type="email" id="email" name="email"
                                            placeholder="john@email.com" required
                                            value={formData.email} onChange={handleChange}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="phone">Phone Number</label>
                                        <input
                                            type="tel" id="phone" name="phone"
                                            placeholder="+1 (555) 000-0000" required
                                            value={formData.phone} onChange={handleChange}
                                        />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="fitnessGoal">Fitness Goal</label>
                                    <select
                                        id="fitnessGoal" name="fitnessGoal" required
                                        value={formData.fitnessGoal} onChange={handleChange}
                                    >
                                        <option value="" disabled>Select your goal</option>
                                        <option value="weight-loss">Weight Loss</option>
                                        <option value="muscle-gain">Muscle Gain</option>
                                        <option value="general-fitness">General Fitness</option>
                                        <option value="flexibility">Flexibility &amp; Mobility</option>
                                        <option value="sport-specific">Sport Specific Training</option>
                                        <option value="endurance">Endurance Building</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="message">Message (Optional)</label>
                                    <textarea
                                        id="message" name="message" rows="4"
                                        placeholder="Tell us about your fitness journey..."
                                        value={formData.message} onChange={handleChange}
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    className="btn btn-primary btn-full btn-glow"
                                    id="submitBtn"
                                    disabled={submitting}
                                >
                                    {submitting ? (
                                        <><i className="fas fa-spinner fa-spin"></i> Submitting...</>
                                    ) : (
                                        <><i className="fas fa-paper-plane"></i> Start Your Fitness Journey</>
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Toast */}
            <div className={`toast${showToast ? ' show' : ''}`} id="toast">
                <div className="toast-content">
                    <i className="fas fa-check-circle"></i>
                    <div>
                        <strong>Success!</strong>
                        <p>Your inquiry has been submitted. We'll contact you within 24 hours!</p>
                    </div>
                </div>
            </div>
        </>
    )
}
