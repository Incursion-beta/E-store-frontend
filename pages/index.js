import Layout from '../components/Layout';
import { useEffect, useRef } from 'react';

export default function Home() {
    const heroRef = useRef(null);

    useEffect(() => {
        const hero = heroRef.current;
        if (hero) {
            const handleMouseMove = (e) => {
                const rect = hero.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                const inner = hero.querySelector('.hero-content');
                if (inner) {
                    inner.style.transform = `perspective(1000px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(20px)`;
                }
            };
            const handleMouseLeave = () => {
                const inner = hero.querySelector('.hero-content');
                if (inner) {
                    inner.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) translateZ(0px)';
                }
            };
            hero.addEventListener('mousemove', handleMouseMove);
            hero.addEventListener('mouseleave', handleMouseLeave);
            return () => {
                hero.removeEventListener('mousemove', handleMouseMove);
                hero.removeEventListener('mouseleave', handleMouseLeave);
            };
        }
    }, []);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-in');
                    }
                });
            },
            { threshold: 0.1 }
        );
        document.querySelectorAll('.scroll-animate').forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <Layout>
            {/* Hero Section */}
            <section className="hero-section" ref={heroRef}>
                <div className="hero-bg-shapes">
                    <div className="floating-shape shape-1"></div>
                    <div className="floating-shape shape-2"></div>
                    <div className="floating-shape shape-3"></div>
                    <div className="floating-shape shape-4"></div>
                    <div className="floating-shape shape-5"></div>
                </div>
                <div className="hero-content">
                    <h1 className="hero-title">
                        <span className="hero-title-line">Discover</span>
                        <span className="hero-title-accent">Premium Style</span>
                    </h1>
                    <p className="hero-subtitle">
                        Explore curated collections with an immersive shopping experience
                    </p>
                    <div className="hero-buttons">
                        <a href="/products" className="btn-3d btn-primary-3d">
                            Shop Now
                            <span className="btn-shine"></span>
                        </a>
                        <a href="/products" className="btn-3d btn-outline-3d">
                            View Collection
                        </a>
                    </div>
                </div>
                <div className="hero-3d-element">
                    <div className="cube-wrapper">
                        <div className="cube">
                            <div className="cube-face front"></div>
                            <div className="cube-face back"></div>
                            <div className="cube-face right"></div>
                            <div className="cube-face left"></div>
                            <div className="cube-face top"></div>
                            <div className="cube-face bottom"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section className="categories-section">
                <h2 className="section-title scroll-animate">
                    <span className="title-decoration"></span>
                    Shop by Category
                    <span className="title-decoration"></span>
                </h2>
                <div className="categories-grid">
                    <div className="category-card scroll-animate" style={{ animationDelay: '0.1s' }}>
                        <div className="category-card-inner">
                            <div className="category-card-front">
                                <div className="category-icon">
                                    <i className="fa fa-tshirt"></i>
                                </div>
                                <h3>Fashion</h3>
                                <div className="category-glow"></div>
                            </div>
                            <div className="category-card-back">
                                <h3>Fashion</h3>
                                <p>Trending styles & premium brands</p>
                                <a href="/products" className="btn-3d btn-small-3d">Explore</a>
                            </div>
                        </div>
                    </div>
                    <div className="category-card scroll-animate" style={{ animationDelay: '0.3s' }}>
                        <div className="category-card-inner">
                            <div className="category-card-front">
                                <div className="category-icon">
                                    <i className="fa fa-laptop"></i>
                                </div>
                                <h3>Electronics</h3>
                                <div className="category-glow"></div>
                            </div>
                            <div className="category-card-back">
                                <h3>Electronics</h3>
                                <p>Latest gadgets & tech essentials</p>
                                <a href="/products" className="btn-3d btn-small-3d">Explore</a>
                            </div>
                        </div>
                    </div>
                    <div className="category-card scroll-animate" style={{ animationDelay: '0.5s' }}>
                        <div className="category-card-inner">
                            <div className="category-card-front">
                                <div className="category-icon">
                                    <i className="fa fa-utensils"></i>
                                </div>
                                <h3>Food</h3>
                                <div className="category-glow"></div>
                            </div>
                            <div className="category-card-back">
                                <h3>Food</h3>
                                <p>Gourmet delights & organic picks</p>
                                <a href="/products" className="btn-3d btn-small-3d">Explore</a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="features-grid">
                    <div className="feature-card scroll-animate glass-card">
                        <div className="feature-icon-wrap">
                            <i className="fa fa-truck"></i>
                        </div>
                        <h3>Free Shipping</h3>
                        <p>On orders over &#8377;999</p>
                    </div>
                    <div className="feature-card scroll-animate glass-card">
                        <div className="feature-icon-wrap">
                            <i className="fa fa-shield-alt"></i>
                        </div>
                        <h3>Secure Payment</h3>
                        <p>100% secure checkout</p>
                    </div>
                    <div className="feature-card scroll-animate glass-card">
                        <div className="feature-icon-wrap">
                            <i className="fa fa-undo"></i>
                        </div>
                        <h3>Easy Returns</h3>
                        <p>30-day return policy</p>
                    </div>
                    <div className="feature-card scroll-animate glass-card">
                        <div className="feature-icon-wrap">
                            <i className="fa fa-headset"></i>
                        </div>
                        <h3>24/7 Support</h3>
                        <p>Dedicated customer care</p>
                    </div>
                </div>
            </section>

            {/* CTA Banner */}
            <section className="cta-section scroll-animate">
                <div className="cta-content">
                    <h2>Ready to elevate your style?</h2>
                    <p>Join thousands of happy customers shopping with us</p>
                    <a href="/products" className="btn-3d btn-primary-3d btn-lg-3d">
                        Start Shopping
                        <span className="btn-shine"></span>
                    </a>
                </div>
                <div className="cta-shapes">
                    <div className="cta-ring ring-1"></div>
                    <div className="cta-ring ring-2"></div>
                    <div className="cta-ring ring-3"></div>
                </div>
            </section>
        </Layout>
    );
}
