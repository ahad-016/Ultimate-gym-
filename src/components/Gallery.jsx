import { useState, useCallback, useEffect } from 'react'
import useScrollAnimation from '../hooks/useScrollAnimation'

const GALLERY_ITEMS = [
    { src: '/images/gallery-1.png', alt: 'Gym Equipment', label: 'Premium Equipment', className: 'gallery-item-large' },
    { src: '/images/gallery-2.png', alt: 'Group Workout', label: 'Group Classes', className: '' },
    { src: '/images/gallery-3.png', alt: 'Battle Ropes', label: 'Intense Training', className: '' },
    { src: '/images/gallery-4.png', alt: 'Recovery Zone', label: 'Recovery Zone', className: 'gallery-item-wide' },
]

export default function Gallery() {
    const headerRef = useScrollAnimation()
    const gridRef = useScrollAnimation()
    const [lightboxSrc, setLightboxSrc] = useState(null)

    const openLightbox = useCallback((src) => setLightboxSrc(src), [])
    const closeLightbox = useCallback(() => setLightboxSrc(null), [])

    // Close lightbox on Escape key
    useEffect(() => {
        if (!lightboxSrc) return
        const handleKey = (e) => { if (e.key === 'Escape') closeLightbox() }
        document.addEventListener('keydown', handleKey)
        document.body.style.overflow = 'hidden'
        return () => {
            document.removeEventListener('keydown', handleKey)
            document.body.style.overflow = ''
        }
    }, [lightboxSrc, closeLightbox])

    return (
        <section className="section gallery" id="gallery">
            <div className="container">
                <div className="section-header animate-on-scroll" ref={headerRef}>
                    <div className="section-label">
                        <i className="fas fa-images"></i> Gallery
                    </div>
                    <h2 className="section-title">
                        Inside <span className="gradient-text">Ultimate Gym</span>
                    </h2>
                    <p className="section-subtitle">
                        Take a look at our world-class facility and energetic workout sessions.
                    </p>
                </div>
                <div className="gallery-grid animate-on-scroll" ref={gridRef}>
                    {GALLERY_ITEMS.map((item) => (
                        <div
                            key={item.src}
                            className={`gallery-item ${item.className}`}
                            onClick={() => openLightbox(item.src)}
                        >
                            <img src={item.src} alt={item.alt} loading="lazy" />
                            <div className="gallery-overlay">
                                <i className="fas fa-expand"></i>
                                <span>{item.label}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Lightbox */}
            {lightboxSrc && (
                <div
                    className="lightbox-overlay"
                    onClick={closeLightbox}
                    style={{
                        position: 'fixed',
                        inset: 0,
                        background: 'rgba(0,0,0,0.9)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 10000,
                        cursor: 'pointer',
                        animation: 'fadeIn 0.3s ease',
                        padding: '40px',
                    }}
                >
                    <img
                        src={lightboxSrc}
                        alt="Gallery preview"
                        style={{
                            maxWidth: '90%',
                            maxHeight: '90vh',
                            borderRadius: '12px',
                            objectFit: 'contain',
                            boxShadow: '0 8px 40px rgba(0,0,0,0.5)',
                        }}
                    />
                </div>
            )}
        </section>
    )
}
