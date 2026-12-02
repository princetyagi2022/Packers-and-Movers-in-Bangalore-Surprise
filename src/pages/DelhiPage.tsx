import { Link } from 'react-router-dom';
import { AlertTriangle, MapPin } from 'lucide-react';
import { Layout } from '../components/Layout';
import { HeroSection } from '../components/HeroSection';
import { ReviewCard } from '../components/ReviewCard';
import { SEOHead } from '../components/SEOHead';
import { DELHI_AREAS, DELHI_REVIEWS, SITE_CONTACT } from '../data/siteData';

export function DelhiPage() {
  return (
    <Layout
      ctaPhone={SITE_CONTACT.delhiHelpline}
      ctaHref={SITE_CONTACT.delhiHelplineHref}
      defaultFromCity="Delhi NCR"
    >
      <SEOHead
        title="Packers and Movers in Delhi NCR & Dwarka | FatShe™ Online Directory"
        description="Find reliable local and intercity packers and movers across Dwarka, East, West, North, and South Delhi NCR. Read verified client reviews and request free moving quotes."
        canonicalPath="/packers-movers-delhi"
        keywords="packers and movers Delhi, Dwarka packers and movers, Delhi NCR relocation, FatShe Delhi directory"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Packers & Movers Delhi', path: '/packers-movers-delhi' },
        ]}
      />

      <HeroSection
        eyebrow="FatShe™ Delhi NCR Online Directory"
        title="Packers and Movers in Delhi NCR &amp; Dwarka"
        subtitle="Compare trusted local and international packers and movers across Dwarka, East, West, North & South Delhi, and intercity routes to Pune, Hyderabad, and Bangalore."
        caption="Packers and Movers Delhi NCR — Local & Intercity Relocation"
        defaultFrom="Delhi NCR"
        imageSrc="/images/sheetal-packers2.jpg"
        imageWidth={1133}
        imageHeight={306}
        isBanner
        imageAlt="Packers and movers crew serving Delhi NCR households and offices"
      />

      <section className="section">
        <div className="container">
          <nav aria-label="Breadcrumb">
            <ol className="breadcrumb">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">Packers &amp; Movers Delhi</li>
            </ol>
          </nav>

          <h2>Delhi NCR Service Areas &amp; Relocation Coverage</h2>
          <p>
            Our directory connects homeowners, corporate professionals, and businesses in New Delhi
            with experienced relocation teams for local shifting, office moves, and long-distance
            interstate transport.
          </p>

          <ul
            style={{
              listStyle: 'none',
              padding: 0,
              margin: '1.25rem 0 0',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 18rem), 1fr))',
              gap: '0.75rem',
            }}
          >
            {DELHI_AREAS.map((area) => (
              <li key={area} className="card" style={{ flexDirection: 'row', alignItems: 'center', gap: '0.65rem' }}>
                <MapPin size={18} color="var(--color-brand-600)" style={{ flexShrink: 0 }} aria-hidden="true" />
                <span style={{ fontWeight: 600 }}>{area}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="delhi-reviews-heading">
        <div className="container">
          <h2 id="delhi-reviews-heading">Recent Client Reviews — Delhi NCR</h2>
          <div className="card-grid" style={{ marginTop: '1.25rem' }}>
            {DELHI_REVIEWS.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="disclaimer-heading">
        <div className="container">
          <div className="notice-box">
            <h2 id="disclaimer-heading" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#78350f', fontSize: '1.25rem' }}>
              <AlertTriangle size={22} aria-hidden="true" />
              Directory Disclaimer
            </h2>
            <p style={{ margin: 0, maxInlineSize: 'none' }}>
              FatShe™ (sheetal.net) operates strictly as an online business listing directory and
              information medium. Customers are advised to independently verify credentials,
              insurance terms, and written estimates with their chosen moving service provider before
              confirming a booking.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
