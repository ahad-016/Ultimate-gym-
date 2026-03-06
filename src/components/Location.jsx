import useScrollAnimation from '../hooks/useScrollAnimation'

export default function Location() {
    const headerRef = useScrollAnimation()
    const mapRef = useScrollAnimation()

    return (
        <section className="section location" id="location">
            <div className="container">
                <div className="section-header animate-on-scroll" ref={headerRef}>
                    <div className="section-label">
                        <i className="fas fa-map-marker-alt"></i> Find Us
                    </div>
                    <h2 className="section-title">
                        Our <span className="gradient-text">Location</span>
                    </h2>
                </div>
                <div className="map-container animate-on-scroll" ref={mapRef}>
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.215209081849!2d-73.98823492404069!3d40.75797623440802!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1710000000000!5m2!1sen!2sus"
                        width="100%"
                        height="450"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Ultimate Gym Location"
                    ></iframe>
                </div>
            </div>
        </section>
    )
}
