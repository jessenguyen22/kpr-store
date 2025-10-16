import { h } from 'preact'
import { useEffect, useRef, useState } from 'preact/hooks'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

/**
 * BilliardsShowcase Component
 * Demo component showcasing Preact + GSAP animations
 * Hiển thị sản phẩm gậy billiards với animation cao cấp
 */
export function BilliardsShowcase({ title = 'Premium Billiard Cues', products = [] }) {
  const containerRef = useRef(null)
  const titleRef = useRef(null)
  const cardsRef = useRef([])
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (!containerRef.current) return

    const ctx = gsap.context(() => {
      // Title animation - fade in from bottom
      gsap.from(titleRef.current, {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 80%',
          end: 'top 50%',
          scrub: 1,
        },
      })

      // Cards stagger animation
      cardsRef.current.forEach((card, index) => {
        if (!card) return

        gsap.from(card, {
          y: 100,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            end: 'top 60%',
            scrub: 1,
          },
        })

        // Hover animation
        card.addEventListener('mouseenter', () => {
          gsap.to(card, {
            y: -10,
            scale: 1.02,
            duration: 0.3,
            ease: 'power2.out',
          })
          setActiveIndex(index)
        })

        card.addEventListener('mouseleave', () => {
          gsap.to(card, {
            y: 0,
            scale: 1,
            duration: 0.3,
            ease: 'power2.out',
          })
        })
      })

      // Parallax effect cho background
      gsap.to(containerRef.current, {
        backgroundPosition: '50% 100%',
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, containerRef)

    return () => ctx.revert() // Cleanup
  }, [products])

  // Demo products nếu không có data
  // Check if products exists and is array with items
  const demoProducts = products && Array.isArray(products) && products.length > 0 ? products : [
    {
      id: 1,
      title: 'Professional Cue Pro-X1',
      price: '$299.99',
      image: 'https://via.placeholder.com/300x400/1a1a1a/d4af37?text=Pro-X1',
      description: 'Tournament-grade professional cue',
    },
    {
      id: 2,
      title: 'Elite Series E-Series',
      price: '$499.99',
      image: 'https://via.placeholder.com/300x400/1a1a1a/d4af37?text=E-Series',
      description: 'Premium crafted elite cue',
    },
    {
      id: 3,
      title: 'Master Class MC-2024',
      price: '$799.99',
      image: 'https://via.placeholder.com/300x400/1a1a1a/d4af37?text=MC-2024',
      description: 'Championship winning design',
    },
  ]

  return (
    <div
      ref={containerRef}
      className="billiards-showcase"
      style={{
        padding: '100px 20px',
        backgroundImage: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
        backgroundSize: '200% 200%',
        backgroundPosition: '50% 0%',
      }}
    >
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h2
          ref={titleRef}
          className="showcase-title"
          style={{
            fontSize: 'clamp(2rem, 5vw, 4rem)',
            fontWeight: '700',
            color: '#d4af37',
            textAlign: 'center',
            marginBottom: '60px',
            letterSpacing: '-0.02em',
          }}
        >
          {title}
        </h2>

        <div
          className="products-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '40px',
          }}
        >
          {demoProducts.map((product, index) => (
            <div
              key={product.id}
              ref={(el) => (cardsRef.current[index] = el)}
              className={`product-card ${activeIndex === index ? 'active' : ''}`}
              style={{
                backgroundColor: '#fff',
                borderRadius: '12px',
                overflow: 'hidden',
                boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
                cursor: 'pointer',
                transition: 'box-shadow 0.3s ease',
              }}
            >
              <div
                className="product-image"
                style={{
                  width: '100%',
                  height: '400px',
                  backgroundImage: `url(${product.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              />
              <div className="product-info" style={{ padding: '24px' }}>
                <h3
                  style={{
                    fontSize: '1.5rem',
                    fontWeight: '600',
                    marginBottom: '8px',
                    color: '#1a1a1a',
                  }}
                >
                  {product.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.95rem',
                    color: '#666',
                    marginBottom: '16px',
                  }}
                >
                  {product.description}
                </p>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span
                    className="price"
                    style={{
                      fontSize: '1.75rem',
                      fontWeight: '700',
                      color: '#d4af37',
                    }}
                  >
                    {product.price}
                  </span>
                  <button
                    style={{
                      backgroundColor: '#1a1a1a',
                      color: '#d4af37',
                      border: 'none',
                      padding: '12px 24px',
                      borderRadius: '6px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#d4af37'
                      e.currentTarget.style.color = '#1a1a1a'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#1a1a1a'
                      e.currentTarget.style.color = '#d4af37'
                    }}
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
