import React from 'react';

const steps = [
    { num: '01', dots: [true, false, false, false], title: 'Content Received', desc: 'Drop your footage in our shared Google Drive or Dropbox folder — raw files, notes, everything.' },
    { num: '02', dots: [true, true, false, false], title: 'Edit & Flow', desc: 'I apply pacing, sound design, motion graphics, and captions to craft a high-retention video.' },
    { num: '03', dots: [true, true, true, false], title: 'Revisions', desc: 'You get 2 rounds of revisions via Frame.io with timestamped comments for pinpoint feedback.' },
    { num: '04', dots: [true, true, true, true], title: 'Delivery & Reuse', desc: 'High-resolution files built for impact, plus short-form clips ready to go viral across every platform.' },
];

const Process: React.FC = () => {
    return (
        <section className="process" id="process">
            <div className="process-inner">
                <div className="section-header">
                    <div className="section-tag">How It Works</div>
                    <h2>The Process</h2>
                    <p>A simple, frictionless workflow from raw footage to finished video.</p>
                </div>
                <div className="process-steps">
                    {steps.map(s => (
                        <div key={s.num} className="step">
                            <div className="step-dots">
                                {s.dots.map((active, i) => (
                                    <div key={i} className={`step-dot ${active ? '' : 'inactive'}`}></div>
                                ))}
                            </div>
                            <div className="step-number">STEP {s.num}</div>
                            <h3>{s.title}</h3>
                            <p>{s.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Process;
