import React from 'react';

const Hero: React.FC = () => {
    return (
        <section className="hero" id="home">
            <div className="hero-inner">
                <div className="hero-left">
                    <div className="hero-badge">
                        <div className="badge-dot"></div>
                        Hurry, only 3 spots left.
                    </div>

                    <h1 className="hero-title">
                        Editing That Grows Channels.
                    </h1>

                    <p className="hero-subtitle">
                        YouTube long-form, Shorts, Reels & TikTok editing for creators who want retention, watch time, and consistency.
                    </p>

                    <div className="hero-cta">
                        <a href="#work" className="btn-primary">View Work</a>
                        <a href="#pricing" className="btn-secondary">See Pricing</a>
                    </div>

                    <div className="hero-social-proof">
                        <div className="avatar-stack">
                            <img src="/assets/avatar-1.png" alt="Creator" />
                            <img src="/assets/avatar-2.png" alt="Creator" />
                            <img src="/assets/avatar-1.png" alt="Creator" />
                            <div className="avatar-count">+95</div>
                        </div>
                        <div className="social-proof-text">
                            <div className="stars">★★★★★</div>
                            <span>Worked with 100+ Creators</span>
                        </div>
                    </div>
                </div>

                <div className="hero-right">
                    <div className="hero-video-card-container">
                        <div className="hero-video-card-gradient" />
                        <div className="hero-video-card-inner">
                            <img src="/assets/hero-1.png" alt="Creator video edit" />
                            <div className="video-caption">
                                <span className="caption-pill">THAT IS</span>
                            </div>
                            <div className="filmstrip-badge">● REC</div>
                        </div>
                        <div className="hero-video-card-glow" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
