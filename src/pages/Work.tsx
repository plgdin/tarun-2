import React, { useState } from 'react';

const projects = [
    { id: 1, type: 'youtube', name: 'Daniel Hart', desc: 'YouTube Long-Form • 1.2M Views', image: '/assets/work-1.png', aspect: 'wide' },
    { id: 2, type: 'short', name: 'Marcus Reid', desc: 'Short-Form Reels • 500K Views', image: '/assets/work-2.png', aspect: 'tall' },
    { id: 3, type: 'youtube', name: 'Brandon Cole', desc: 'YouTube Long-Form • 850K Views', image: '/assets/work-3.png', aspect: 'wide' },
    { id: 4, type: 'short', name: 'Nathan Brooks', desc: 'Short-Form TikTok • 2.1M Views', image: '/assets/work-4.png', aspect: 'tall' },
    { id: 5, type: 'youtube', name: 'Ethan Cole', desc: 'YouTube Long-Form • 400K Views', image: '/assets/work-1.png', aspect: 'wide' },
    { id: 6, type: 'short', name: 'Joshua Miles', desc: 'Short-Form Reels • 3.5M Views', image: '/assets/work-2.png', aspect: 'tall' },
];

const Work: React.FC = () => {
    const [filter, setFilter] = useState<'all' | 'short' | 'youtube'>('all');

    const filtered = filter === 'all' ? projects : projects.filter(p => p.type === filter);

    return (
        <section className="work" id="work">
            <div className="work-inner">
                <div className="section-header">
                    <div className="section-tag">Portfolio</div>
                    <h2>Selected Work</h2>
                    <p>A snapshot of content built for growth.</p>
                </div>

                <div className="filter-tabs">
                    <button className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All</button>
                    <button className={`filter-btn ${filter === 'short' ? 'active' : ''}`} onClick={() => setFilter('short')}>Short-Form & Reels</button>
                    <button className={`filter-btn ${filter === 'youtube' ? 'active' : ''}`} onClick={() => setFilter('youtube')}>YouTube</button>
                </div>

                <div className="portfolio-grid">
                    {filtered.map(p => (
                        <div key={p.id} className="portfolio-item">
                            <div className={`item-visual ${p.aspect}`} style={{ backgroundImage: `url('${p.image}')` }}>
                                <div className="creator-badge">
                                    <img src="/assets/avatar-1.png" alt={p.name} />
                                    <span>{p.name}</span>
                                </div>
                                <div className="play-overlay">
                                    <svg width="48" height="48" viewBox="0 0 24 24" fill="white" opacity="0.9"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                                </div>
                            </div>
                            <div className="item-info">
                                <h4>{p.name}</h4>
                                <p>{p.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Work;
