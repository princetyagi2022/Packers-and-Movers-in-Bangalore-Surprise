import { CheckCircle2 } from 'lucide-react';
import { QuoteForm } from './QuoteForm';

interface HeroSectionProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  caption: string;
  defaultFrom?: string;
  imageSrc?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt?: string;
  isBanner?: boolean;
}

export function HeroSection({
  eyebrow,
  title,
  subtitle,
  caption,
  defaultFrom = '',
  imageSrc = '/images/shifting.jpg',
  imageWidth = 1024,
  imageHeight = 1024,
  imageAlt = 'Professional packers and movers team loading household goods',
  isBanner = false,
}: HeroSectionProps) {
  return (
    <section className="hero">
      <div className="container hero__grid">
        <div>
          <span className="hero__eyebrow">
            <CheckCircle2 size={15} aria-hidden="true" />
            {eyebrow}
          </span>
          <h1 className="hero__title">{title}</h1>
          <p className="hero__subtitle">{subtitle}</p>

          <figure className="hero__media" style={{ margin: 0 }}>
            <img
              src={imageSrc}
              alt={imageAlt}
              width={imageWidth}
              height={imageHeight}
              fetchPriority="high"
              className="hero__image"
              style={
                isBanner
                  ? {
                      aspectRatio: 'auto',
                      objectFit: 'contain',
                      backgroundColor: '#ffffff',
                      padding: '0.5rem',
                    }
                  : undefined
              }
            />
            <figcaption className="hero__caption">{caption}</figcaption>
          </figure>
        </div>

        <QuoteForm defaultFrom={defaultFrom} />
      </div>
    </section>
  );
}
