import React from 'react';

const features = [
    'YouTube Long-Form Editing (up to 30 min)',
    'Short-Form Repurposing (up to 15 clips/mo)',
    'Color Grading & Sound Design',
    'Motion Graphics & Subtitles',
    'Thumbnail Design (4/month)',
    '2 Revision Rounds per Video',
    'Frame.io Review Portal',
    'Delivery within 3–5 Business Days',
];

const Contact: React.FC = () => {
    return (
        <>
            {/* Pricing Section */}
            <section className="pricing" id="pricing">
                <div className="pricing-inner">
                    <div className="section-header">
                        <div className="section-tag">Pricing</div>
                        <h2>Simple, Transparent Pricing</h2>
                    </div>
                    <div className="pricing-card">
                        <div className="pricing-top">
                            <div className="pricing-badge">
                                <div className="badge-dot"></div>
                                3 spots left
                            </div>
                            <div className="pricing-name">Full-Service Editing</div>
                            <div className="pricing-desc">For creators who publish consistently and want elite production quality.</div>
                            <div className="pricing-amount">
                                <span className="amount">$1,900</span>
                                <span className="period">/ month</span>
                            </div>
                        </div>
                        <div className="pricing-features">
                            {features.map(f => (
                                <div key={f} className="pricing-feature">
                                    <div className="check-icon">
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                    </div>
                                    {f}
                                </div>
                            ))}
                        </div>
                        <div className="pricing-cta">
                            <a href="#contact" className="btn-primary">Get Started</a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact / Booking Section */}
            <section className="contact" id="contact">
                <div className="contact-inner">
                    <div className="contact-left">
                        <div className="section-tag" style={{ width: 'fit-content' }}>Booking</div>
                        <h2>Book a Free Strategy Call</h2>
                        <p>Let's discuss your channel, your goals, and how I can help you grow faster with better content. No strings attached.</p>
                        <div className="contact-email">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                            <a href="mailto:edit@yourbrand.com">edit@yourbrand.com</a>
                        </div>
                        <div className="social-links">
                            <a href="#" className="social-link" aria-label="Twitter">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"></path></svg>
                            </a>
                            <a href="#" className="social-link" aria-label="Instagram">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                            </a>
                            <a href="#" className="social-link" aria-label="LinkedIn">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"></path><circle cx="4" cy="4" r="2"></circle></svg>
                            </a>
                        </div>
                    </div>
                    <div className="cal-embed">
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="rgba(255,59,48,0.4)" strokeWidth="1.5"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                        <p>Add your Cal.com embed script here to enable live scheduling directly on this page.</p>
                        <a href="https://cal.com/" target="_blank" rel="noopener noreferrer" className="btn-primary">Schedule on Cal.com →</a>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Contact;
