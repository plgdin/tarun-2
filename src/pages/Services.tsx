import React from 'react';
import { CircularTestimonials } from '../components/ui/circular-testimonials';

const talents = [
  {
    quote:
      "Directing is about creating a cohesive vision, setting the pacing, guiding the emotional beats of the performance, and orchestrating every visual and auditory element to immerse the audience.",
    name: "Director",
    designation: "FILM & VISUAL STORIES",
    src: "/assets/service-1.png",
  },
  {
    quote:
      "Acting requires vulnerability and presence. It is the art of breathing life into a character, transforming lines on a page into genuine human emotion that resonates with the viewer.",
    name: "Actor",
    designation: "ON-SCREEN PERFORMANCE",
    src: "/assets/service-2.png",
  },
  {
    quote:
      "Writing is the blueprint of all emotion. From the initial hook to the final resolution, a strong script defines the structure, subtext, and pacing that drives the entire production forward.",
    name: "Writer",
    designation: "SCREENPLAY & NARRATIVE DESIGN",
    src: "/assets/hero-1.png",
  },
];

const Services: React.FC = () => {
  return (
    <section className="services py-20" id="services" style={{ background: '#0a0a0a' }}>
      <div className="services-inner max-w-7xl mx-auto px-6 md:px-12">
        <div className="section-header mb-12">
          <div className="section-tag font-bold">Talents</div>
          <h2>A man of many talents</h2>
          <p>Delivering high-caliber artistry across multiple disciplines of film production.</p>
        </div>
        
        <div className="flex items-center justify-center relative mt-8">
          <CircularTestimonials
            testimonials={talents}
            autoplay={true}
            colors={{
              name: "#ffffff",
              designation: "#FF3B30",
              testimony: "#d1d1d1",
              arrowBackground: "#181818",
              arrowForeground: "#ffffff",
              arrowHoverBackground: "#FF3B30",
            }}
            fontSizes={{
              name: "2rem",
              designation: "0.85rem",
              quote: "1.25rem",
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default Services;
