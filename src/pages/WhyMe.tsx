import React from 'react';

const WhyMe: React.FC = () => {
    return (
        <section className="why-me" id="about">
            <div className="why-me-inner">
                <div className="why-me-visual">
                    <div className="retention-graph-placeholder">
                        <svg width="80%" height="60%" viewBox="0 0 300 200" preserveAspectRatio="none">
                            <defs>
                                <linearGradient id="graphGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="rgba(255,59,48,0.4)" />
                                    <stop offset="100%" stopColor="rgba(255,59,48,0)" />
                                </linearGradient>
                            </defs>
                            <path d="M0 180 C30 160, 60 120, 90 100 C120 80, 150 70, 180 60 C210 50, 240 55, 270 50 L300 48 L300 200 L0 200Z" fill="url(#graphGrad)" />
                            <path d="M0 180 C30 160, 60 120, 90 100 C120 80, 150 70, 180 60 C210 50, 240 55, 270 50 L300 48" fill="none" stroke="var(--accent)" strokeWidth="2" />
                            {/* Y-axis labels */}
                            <text x="10" y="50" fill="#888" fontSize="10">100%</text>
                            <text x="10" y="105" fill="#888" fontSize="10">50%</text>
                            <text x="10" y="185" fill="#888" fontSize="10">0%</text>
                            {/* X-axis labels */}
                            <text x="0" y="198" fill="#888" fontSize="9">0:00</text>
                            <text x="130" y="198" fill="#888" fontSize="9">5:00</text>
                            <text x="260" y="198" fill="#888" fontSize="9">10:00</text>
                            {/* Title */}
                            <text x="150" y="20" fill="white" fontSize="11" textAnchor="middle" fontWeight="600">Audience Retention</text>
                        </svg>
                    </div>
                </div>
                <div className="why-me-features">
                    <div className="why-me-header">
                        <div className="section-tag" style={{ marginBottom: '1rem' }}>Why Work With Me</div>
                        <h2>More than just "cutting" footage</h2>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon-box">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4M12 8h.01"></path></svg>
                        </div>
                        <div>
                            <h3>Psychology-Driven Editing</h3>
                            <p>I edit for human psychology — YouTube jump-cuts, TikTok zoom-cuts — every platform has its own grammar and I'm fluent in all of them.</p>
                        </div>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon-box">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2"><path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                        </div>
                        <div>
                            <h3>Native Style Per Platform</h3>
                            <p>Every cut is intentional. I match the energy and pacing your audience expects, from long-form YouTube storytelling to snappy Reels.</p>
                        </div>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon-box">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                        </div>
                        <div>
                            <h3>48–72hr Fast Turnaround</h3>
                            <p>Short-form clips delivered in 48–72 hours. Long-form YouTube videos ready in 3–5 business days. Consistency you can rely on.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyMe;
