import React, { useState } from 'react';
import { ContainerScroll } from '../components/ui/container-scroll-animation';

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
        <section className="work" id="work" style={{ height: 'auto', padding: '0 0 6rem 0' }}>
            <ContainerScroll
                titleComponent={
                    <div className="section-header">
                        <div className="section-tag">Portfolio</div>
                        <h2>Selected Work</h2>
                        <p>A snapshot of content built for growth. Scroll to rotate.</p>
                    </div>
                }
            >
                <div className="h-full w-full bg-[#121212] text-white flex flex-col">
                    {/* Mock Window Header */}
                    <div className="portfolio-studio-header">
                        <div className="window-dots">
                            <span className="window-dot red" />
                            <span className="window-dot yellow" />
                            <span className="window-dot green" />
                            <span className="window-title">CreatorStudio_v1.0.4</span>
                        </div>
                        
                        {/* Filter Tabs inside the window dashboard */}
                        <div className="portfolio-studio-tabs">
                            {(['all', 'short', 'youtube'] as const).map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setFilter(tab)}
                                    className={`portfolio-studio-tab-btn ${
                                        filter === tab ? 'active' : ''
                                    }`}
                                >
                                    {tab === 'all' ? 'All Work' : tab === 'short' ? 'Shorts' : 'YouTube'}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Grid of images and videos inside the scroll card */}
                    <div className="portfolio-studio-grid custom-scrollbar">
                        {filtered.map((p) => (
                            <div key={p.id} className="studio-item">
                                <div className="studio-item-visual">
                                    <img
                                        src={p.image}
                                        alt={p.name}
                                    />
                                    <div className="studio-play-overlay">
                                        <div className="studio-play-btn">
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                                                <polygon points="5 3 19 12 5 21 5 3" />
                                            </svg>
                                        </div>
                                    </div>
                                    
                                    <div className="studio-creator-badge">
                                        <img src="/assets/avatar-1.png" alt={p.name} />
                                        <span>{p.name}</span>
                                    </div>
                                </div>
                                
                                <div className="studio-item-info">
                                    <h4 className="studio-item-name">{p.name}</h4>
                                    <p className="studio-item-desc">{p.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </ContainerScroll>
        </section>
    );
};

export default Work;
