import React, { useState, useRef, useEffect } from 'react';

const Services: React.FC = () => {
    const sliderRef = useRef<HTMLDivElement>(null);
    const [sliderValue, setSliderValue] = useState(50);
    const [isDragging, setIsDragging] = useState(false);

    const handleMove = (clientX: number) => {
        if (!sliderRef.current) return;
        const rect = sliderRef.current.getBoundingClientRect();
        let pct = ((clientX - rect.left) / rect.width) * 100;
        pct = Math.max(0, Math.min(100, pct));
        setSliderValue(pct);
    };

    useEffect(() => {
        const onMove = (e: MouseEvent) => isDragging && handleMove(e.clientX);
        const onTouchMove = (e: TouchEvent) => isDragging && handleMove(e.touches[0].clientX);
        const onUp = () => setIsDragging(false);
        if (isDragging) {
            window.addEventListener('mousemove', onMove);
            window.addEventListener('mouseup', onUp);
            window.addEventListener('touchmove', onTouchMove, { passive: false });
            window.addEventListener('touchend', onUp);
        }
        return () => {
            window.removeEventListener('mousemove', onMove);
            window.removeEventListener('mouseup', onUp);
            window.removeEventListener('touchmove', onTouchMove);
            window.removeEventListener('touchend', onUp);
        };
    }, [isDragging]);

    const cards = [
        {
            num: '01',
            title: 'YouTube Long-Form',
            desc: 'Professional storytelling, pacing, subtitles, and visual enhancements to maximize AVD and click-through rate.',
            features: ['A-Roll & B-Roll Cutting', 'Motion Graphics & VFX', 'Sound Design & Mixing'],
            visualClass: 'card-1',
            visual: (
                <div className="placeholder-visual" style={{ backgroundImage: "url('/assets/service-1.png')", backgroundSize: 'cover' }}></div>
            ),
        },
        {
            num: '02',
            title: 'Short-Form Repurposing',
            desc: 'Long-form cutdowns into viral hooks, fast-paced captions, and high-retention clips for TikTok, Reels & Shorts.',
            features: ['Hook Optimization', 'Dynamic Captions', 'Platform-Native Editing'],
            visualClass: 'card-2',
            visual: (
                <div className="placeholder-visual" style={{ backgroundImage: "url('/assets/service-2.png')", backgroundSize: 'cover' }}></div>
            ),
        },
        {
            num: '03',
            title: 'Thumbnail Design',
            desc: 'CTR-focused thumbnail composition with bold graphics, contrast, and face-based visual hierarchy.',
            features: ['Composition Design', 'Bold Typography', 'A/B Testing Support'],
            visualClass: 'card-3',
            visual: (
                <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, #1a0a0a 0%, #2d0d0d 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="rgba(255,59,48,0.4)" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="3"></rect><path d="M3 9h18M9 21V9"></path></svg>
                </div>
            ),
        },
        {
            num: '04',
            title: 'Color Grading',
            desc: 'Cinematic color correction and skin-tone balancing to give your footage a premium, professional look.',
            features: ['Color Correction', 'Shot Matching', 'Stylized LUTs'],
            visualClass: 'card-4',
            visual: (
                <div
                    className="comparison-slider"
                    ref={sliderRef}
                    onMouseDown={() => setIsDragging(true)}
                    onTouchStart={() => setIsDragging(true)}
                >
                    <div className="slider-image after" style={{ backgroundImage: "url('/assets/color-after.png')" }}>
                        <span className="label after-label">After</span>
                    </div>
                    <div className="slider-image before" style={{ backgroundImage: "url('/assets/color-before.png')", width: `${sliderValue}%` }}>
                        <span className="label before-label">Before</span>
                    </div>
                    <div className="slider-handle" style={{ left: `${sliderValue}%` }}>
                        <div className="handle-button">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 18 9 12 15 6"></polyline></svg>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"></polyline></svg>
                        </div>
                    </div>
                </div>
            ),
        },
    ];

    return (
        <section className="services" id="services">
            <div className="services-inner">
                <div className="section-header">
                    <div className="section-tag">Services</div>
                    <h2>Everything You Need to Grow</h2>
                    <p>End-to-end post-production solutions built for modern creators.</p>
                </div>
                <div className="services-stack">
                    {cards.map((card) => (
                        <div key={card.num} className={`service-card sticky-card ${card.visualClass}`}>
                            <div className="card-content">
                                <div className="card-info">
                                    <div className="card-num">{card.num}</div>
                                    <h3>{card.title}</h3>
                                    <p>{card.desc}</p>
                                    <ul className="feature-list">
                                        {card.features.map((f) => (
                                            <li key={f}>
                                                <div className="check-icon">
                                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                                </div>
                                                {f}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="card-visual">{card.visual}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
