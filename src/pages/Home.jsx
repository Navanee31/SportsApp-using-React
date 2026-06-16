import { Link } from "react-router-dom";

function Home() {

    const features = [
        {
            icon: "🏅",
            title: "Curated Sports",
            description:
                "Hand-picked sports from around the globe — from classic team games to adrenaline-pumping extreme sports.",
        },
        {
            icon: "🎯",
            title: "All Skill Levels",
            description:
                "Find sports for every level — from beginner-friendly activities to advanced competitive disciplines.",
        },
        {
            icon: "⭐",
            title: "Expert Reviews",
            description:
                "Detailed ratings, equipment guides, and insights to help you pick the perfect sport for you.",
        },
    ];

    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero" id="hero-section">
                <div className="hero-shapes">
                    <div className="hero-shape hero-shape-1"></div>
                    <div className="hero-shape hero-shape-2"></div>
                    <div className="hero-shape hero-shape-3"></div>
                </div>

                <div className="hero-content">
                    <span className="hero-badge">🏆 Explore Sports</span>
                    <h1 className="hero-title">Discover Your Next<span className="hero-gradient-text"> Champion Sport</span></h1>
                    <p className="hero-subtitle">Explore 25+ world-class sports from every corner of the globe. From thrilling team competitions to solo athletic pursuits, find your perfect match.</p>
                    <div className="hero-actions">
                        <Link
                            to="/sports"
                            className="hero-btn hero-btn-primary"
                            id="hero-explore-btn"
                        >
                            Explore Sports →
                        </Link>
                    </div>
                </div>
            </section>

            {/* Stats Bar */}
            <section className="stats-bar" id="stats-section">
                <div className="stat-item">
                    <span className="stat-number">25+</span>
                    <span className="stat-label">Sports</span>
                </div>
                <div className="stat-divider"></div>
                <div className="stat-item">
                    <span className="stat-number">9</span>
                    <span className="stat-label">Categories</span>
                </div>
                <div className="stat-divider"></div>
                <div className="stat-item">
                    <span className="stat-number">50K+</span>
                    <span className="stat-label">Athletes</span>
                </div>
                <div className="stat-divider"></div>
                <div className="stat-item">
                    <span className="stat-number">4.8</span>
                    <span className="stat-label">Avg Rating</span>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="home-section" id="features-section">
                <div className="section-header">
                    <h2 className="section-title">💎 Why Sports Explorer?</h2>
                    <p className="section-subtitle">Everything you need to discover and master your next sport</p>
                </div>

                <div className="features-grid">
                    {features.map((feature, index) => (
                        <div key={index} className="feature-card" id={`feature-${index}`}>
                            <span className="feature-icon">{feature.icon}</span>
                            <h3 className="feature-title">{feature.title}</h3>
                            <p className="feature-desc">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Footer CTA */}
            <section className="home-cta" id="home-cta-section">
                <h2>Ready to Play?</h2>
                <p>Start exploring world-class sports with Sports Explorer today.</p>
                <Link to="/sports" className="hero-btn hero-btn-primary" id="cta-get-started">
                    Get Started — It's Free →
                </Link>
            </section>
        </div>
    );
}

export default Home;
