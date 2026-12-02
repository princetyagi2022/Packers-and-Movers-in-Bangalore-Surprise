import { Link } from 'react-router-dom';
import { CheckCircle2, Tv, Video } from 'lucide-react';
import { Layout } from '../components/Layout';
import { HeroSection } from '../components/HeroSection';
import { ReviewCard } from '../components/ReviewCard';
import { SEOHead } from '../components/SEOHead';
import {
  BANGALORE_INTERCITY_RATES,
  BANGALORE_LOCAL_RATES,
  BANGALORE_REVIEWS,
} from '../data/siteData';

export function BangalorePage() {
  return (
    <Layout defaultFromCity="Bangalore">
      <SEOHead
        title="Packers and Movers in Bangalore | Rates, Reviews & Booking | FatShe™"
        description="Compare transparent local and intercity packers and movers charges in Bangalore. Book a 15-minute WhatsApp video survey for Whitefield and pan-India moves with FatShe™ Top 5."
        canonicalPath="/packers-and-movers-bangalore"
        keywords="packers and movers Bangalore, FatShe packers and movers Bangalore, Bangalore shifting charges, Whitefield movers"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Packers & Movers Bangalore', path: '/packers-and-movers-bangalore' },
        ]}
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          serviceType: 'Packers and Movers in Bangalore',
          provider: {
            '@type': 'Organization',
            name: 'FatShe™ Business Directory',
          },
          areaServed: {
            '@type': 'City',
            name: 'Bangalore',
          },
        }}
      />

      <HeroSection
        eyebrow="FatShe™ Top 5 Verified Bangalore Movers"
        title="Packers and Movers in Bangalore — Transparent Rates & Online Booking"
        subtitle="Safe household shifting, Whitefield local moves, Smart TV & sofa protection, and intercity relocation from Bangalore to Kolkata, Mumbai, Pune, Hyderabad, and Delhi."
        caption="Packers and Movers Bangalore — Free Home & Video Survey"
        defaultFrom="Bangalore"
        imageAlt="Packers and movers team in Bangalore handling household furniture"
      />

      <section className="section">
        <div className="container">
          <nav aria-label="Breadcrumb">
            <ol className="breadcrumb">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">Packers and Movers Bangalore</li>
            </ol>
          </nav>

          <h2>Online Booking System &amp; Safe Relocation Services</h2>
          <p>
            Whether you are relocating locally within Whitefield, Indiranagar, or Koramangala, or
            planning an intercity move across India, FatShe™ connects you with vetted moving teams
            offering free home visits and instant 15-minute WhatsApp video checklist surveys.
          </p>

          <div className="card-grid" style={{ marginTop: '1.5rem' }}>
            <article className="card">
              <Video size={26} color="var(--color-brand-600)" aria-hidden="true" />
              <h3>15-Minute Virtual Video Quote</h3>
              <p>
                Show your inventory via WhatsApp video call for an accurate, zero-surprise moving
                estimate—plus free on-site home visits on request.
              </p>
            </article>
            <article className="card">
              <Tv size={26} color="var(--color-brand-600)" aria-hidden="true" />
              <h3>Smart TV, Sofa &amp; Appliance Care</h3>
              <p>
                Dedicated bubble wrap, corrugated sheets, and custom crating for Smart TVs,
                upholstered sofas, glass dining tables, and kitchen appliances.
              </p>
            </article>
            <article className="card">
              <CheckCircle2 size={26} color="var(--color-brand-600)" aria-hidden="true" />
              <h3>Dust-Free &amp; Timely Delivery</h3>
              <p>
                GPS-tracked closed containers and trained crews ensure 100% pest-free, dust-free,
                and punctual doorstep delivery.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="blr-rates-heading">
        <div className="container">
          <h2 id="blr-rates-heading">Estimated Packers &amp; Movers Charges from Bangalore</h2>
          <p>
            Indicative local and intercity relocation costs. Final quotes depend on inventory volume,
            floor access, and packing grade.
          </p>

          <div className="table-wrap" style={{ marginTop: '1.25rem', marginBottom: '2rem' }}>
            <table>
              <caption>Intercity Shifting &amp; Vehicle Transport Charges</caption>
              <thead>
                <tr>
                  <th scope="col">Route</th>
                  <th scope="col">1 BHK</th>
                  <th scope="col">2 BHK</th>
                  <th scope="col">3 BHK</th>
                  <th scope="col">Car / Vehicle</th>
                </tr>
              </thead>
              <tbody>
                {BANGALORE_INTERCITY_RATES.map((row) => (
                  <tr key={row.route}>
                    <th scope="row" style={{ background: 'transparent', color: 'var(--color-navy-900)' }}>
                      {row.route}
                    </th>
                    <td>{row.oneBhk}</td>
                    <td>{row.twoBhk}</td>
                    <td>{row.threeBhk}</td>
                    <td>{row.vehicle}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="table-wrap">
            <table>
              <caption>Local Bangalore Shifting Charges (Up to 12 km)</caption>
              <thead>
                <tr>
                  <th scope="col">Home Size</th>
                  <th scope="col">Estimated Cost Range</th>
                </tr>
              </thead>
              <tbody>
                {BANGALORE_LOCAL_RATES.map((item) => (
                  <tr key={item.size}>
                    <th scope="row" style={{ background: 'transparent', color: 'var(--color-navy-900)' }}>
                      {item.size}
                    </th>
                    <td>{item.range}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="blr-reviews-heading">
        <div className="container">
          <h2 id="blr-reviews-heading">Customer Reviews — Bangalore Packers &amp; Movers</h2>
          <div className="card-grid" style={{ marginTop: '1.25rem' }}>
            {BANGALORE_REVIEWS.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
