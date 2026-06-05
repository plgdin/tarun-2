import React, { useEffect, useRef, useState } from 'react';

const AnimatedCounter: React.FC<{ target: number; suffix?: string; title: string }> = ({ target, suffix = '', title }) => {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLDivElement>(null);
    useEffect(() => {
        let animated = false;
        const observer = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting && !animated) {
                animated = true;
                const duration = 2000;
                const increment = target / (duration / 16);
                let current = 0;
                const update = () => {
                    current += increment;
                    if (current < target) { setCount(Math.ceil(current)); requestAnimationFrame(update); }
                    else { setCount(target); }
                };
                update();
            }
        }, { threshold: 0.5 });
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [target]);
    return (
        <div className="stat" ref={ref}>
            <div><span className="counter">{count}</span><span className="stat-suffix">{suffix}</span></div>
            <p>{title}</p>
        </div>
    );
};

const testimonials = [
    { name: 'Daniel Brooks', role: 'Tech Creator (800K Subs)', quote: '"Absolutely transformed my YouTube channel. The pacing, the retention tricks, the graphics — everything is next level. My average view duration jumped by 40%."' },
    { name: 'Maya Rodriguez', role: 'Podcast Host', quote: '"I handed over hours of messy podcast footage, and got back 15 viral clips that blew up my TikTok in 2 weeks. Workflow is seamless."' },
    { name: 'Sophie Turner', role: 'Lifestyle Creator', quote: '"The color grading alone is worth it. My content finally looks cinematic and premium. My audience noticed immediately — comments are through the roof."' },
    { name: 'Olivia Bennett', role: 'Entrepreneur & Coach', quote: '"Fast, professional, and genuinely cares about performance. Not just aesthetics. My course launch video hit 1M views organically."' },
];

const SocialProof: React.FC = () => {
    return (
        <section className="social-proof">
            <div className="social-proof-inner">
                <div className="section-header">
                    <div className="section-tag">Results</div>
                    <h2>Numbers That Speak Volumes</h2>
                </div>
                <div className="stats-container">
                    <AnimatedCounter target={500} suffix="+" title="Videos Delivered" />
                    <AnimatedCounter target={7} suffix="+" title="Years Editing Experience" />
                    <AnimatedCounter target={99} suffix="%" title="Happy Clients" />
                    <AnimatedCounter target={60} suffix="+" title="Creators Supported" />
                </div>
                <div className="testimonials">
                    {testimonials.map(t => (
                        <div key={t.name} className="testimonial-card">
                            <div className="stars-row">★★★★★</div>
                            <p className="quote">{t.quote}</p>
                            <div className="author">
                                <img src="/assets/avatar-1.png" alt={t.name} />
                                <div>
                                    <strong>{t.name}</strong>
                                    <span>{t.role}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SocialProof;
