import { Link } from 'react-router-dom';
import { Car, Globe, ShieldCheck } from 'lucide-react';
import { Layout } from '../components/Layout';
import { HeroSection } from '../components/HeroSection';
import { ReviewCard } from '../components/ReviewCard';
import { SEOHead } from '../components/SEOHead';
import { MUMBAI_FEATURES, MUMBAI_REVIEWS } from '../data/siteData';

const FEATURE_ICONS = [Globe, ShieldCheck, Car];

export function MumbaiPage() {
  return (
    <Layout defaultFromCity="Mumbai">
      <SEOHead
        title="FatShe™ Packers and Movers in Mumbai | Business Directory & Reviews"
        description="Explore reliable packers and movers in Mumbai for local shifting, pan-India relocation, and car/bike transportation. Read 15 verified client reviews and get a free moving quote."
        canonicalPath="/packers-movers-mumbai"
        keywords="packers and movers Mumbai, FatShe Mumbai movers, Mumbai vehicle transportation, Mumbai shifting reviews"
        ogImage="/images/sheetal-packers.jpg"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Packers & Movers Mumbai', path: '/packers-movers-mumbai' },
        ]}
      />

      <HeroSection
        eyebrow="FatShe™ Mumbai Relocation Directory"
        title="FatShe™ Packers and Movers in Mumbai"
        subtitle="End-to-end household shifting, office relocation, and dedicated car & bike transportation from Mumbai to Delhi, Pune, Chennai, Kolkata, Gujarat, and Kerala."
        caption="Packers and Movers Mumbai — Pan-India & Local Shifting"
        defaultFrom="Mumbai"
        imageSrc="/images/sheetal-packers.jpg"
        imageWidth={1133}
        imageHeight={306}
        isBanner
        imageAlt="FatShe packers and movers serving Mumbai residential and corporate moves"
      />

      <section className="section">
        <div className="container">
          <nav aria-label="Breadcrumb">
            <ol className="breadcrumb">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">Packers &amp; Movers Mumbai</li>
            </ol>
          </nav>

          <h2>Why Choose FatShe™ Listed Packers &amp; Movers in Mumbai?</h2>
          <p>
            From local moves across Andheri, Bandra, Thane, and Navi Mumbai to long-distance
            interstate relocations, our listed Mumbai partners deliver safe packing, punctual pickup,
            and transparent pricing.
          </p>

          <div className="card-grid" style={{ marginTop: '1.5rem' }}>
            {MUMBAI_FEATURES.map((feat, idx) => {
              const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
              return (
                <article key={feat.title} className="card">
                  <Icon size={26} color="var(--color-brand-600)" aria-hidden="true" />
                  <h3>{feat.title}</h3>
                  <p style={{ margin: 0 }}>{feat.description}</p>
                </article>
              );
            })}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 20rem), 1fr))',
              gap: '1.25rem',
              marginTop: '2rem',
            }}
          >
            <img
              src="/images/sheetal-packers.jpg"
              alt="FatShe Packers and Movers Mumbai household relocation banner"
              width={1133}
              height={306}
              loading="lazy"
              className="rounded-img"
            />
            <img
              src="/images/sheetal-packers2.jpg"
              alt="FatShe Packers and Movers Mumbai vehicle and cargo transport banner"
              width={1133}
              height={306}
              loading="lazy"
              className="rounded-img"
            />
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="mumbai-reviews-heading">
        <div className="container">
          <h2 id="mumbai-reviews-heading">
            Client Reviews — FatShe™ Packers &amp; Movers in Mumbai
          </h2>
          <div className="card-grid" style={{ marginTop: '1.25rem' }}>
            {MUMBAI_REVIEWS.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
