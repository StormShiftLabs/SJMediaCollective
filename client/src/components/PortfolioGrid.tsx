import { useState } from 'react';
import familyPortrait from '@assets/generated_images/Family_portrait_autumn_session_da415bc5.png';
import businessWoman from '@assets/generated_images/Professional_business_headshot_woman_f8f7401b.png';
import businessMan from '@assets/generated_images/Professional_business_headshot_man_74b8b964.png';
import familyLifestyle from '@assets/generated_images/Candid_family_lifestyle_session_b5138824.png';
import coupleEngagement from '@assets/generated_images/Couple_engagement_portrait_session_be7adc2f.png';
import seniorPortrait from '@assets/generated_images/High_school_senior_portrait_f6328f61.png';

const photographyImages = [
  { src: familyPortrait, alt: "Family autumn portrait session", category: "Family Photography" },
  { src: businessWoman, alt: "Professional business headshot", category: "Business Headshots" },
  { src: businessMan, alt: "Executive portrait", category: "Business Headshots" },
  { src: familyLifestyle, alt: "Candid family lifestyle session", category: "Family Photography" },
  { src: coupleEngagement, alt: "Couple engagement session", category: "Engagement Photography" },
  { src: seniorPortrait, alt: "High school senior portrait", category: "Senior Portraits" },
];

export function PortfolioGrid() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Captured Moments That Matter
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Every photo tells a story. Let us help you tell yours.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {photographyImages.map((image, index) => (
            <div
              key={index}
              className="relative group overflow-hidden rounded-lg aspect-[4/3] cursor-pointer"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              data-testid={`image-portfolio-${index}`}
            >
              <div className="w-full h-full bg-muted animate-pulse" />
              <img
                src={image.src}
                alt={image.alt}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
                onLoad={(e) => {
                  const img = e.currentTarget;
                  const skeleton = img.previousElementSibling;
                  if (skeleton) skeleton.remove();
                }}
              />
              <div
                className={`absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent transition-opacity duration-300 ${
                  hoveredIndex === index ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-sm font-semibold text-primary mb-1">
                    {image.category}
                  </p>
                  <p className="text-lg font-medium">{image.alt}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
