import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Globe, Megaphone, ShieldCheck } from 'lucide-react';
import { Layout } from '../components/Layout';
import { HeroSection } from '../components/HeroSection';
import { SEOHead } from '../components/SEOHead';

export function HomePage() {
  return (
    <Layout>
      <SEOHead
        title="FatShe™ Business Directory | Trusted Packers, Movers & Digital Marketing"
        description="Welcome to FatShe™ (sheetal.net), an online business listing directory connecting customers with verified packers and movers in Bangalore, Delhi NCR, and Mumbai, plus SEO & digital marketing services."
        canonicalPath="/"
        keywords="FatShe business directory, packers and movers India, Bangalore movers, Delhi packers, Mumbai relocation, digital marketing SEO"
        ogImage="/images/business-directory.jpg"
      />

      <HeroSection
        eyebrow="FatShe™ Top 5 Business Listing Directory"
        title="FatShe™ Business Directory & Relocation Network"
        subtitle="Connect with verified packers and movers across Bangalore, Delhi NCR, and Mumbai—or grow your brand visibility with our tailored digital marketing and SEO services."
        caption="Pan-India Relocation & Verified Business Directory"
        imageSrc="/images/business-directory.jpg"
        imageWidth={640}
        imageHeight={400}
        imageAlt="FatShe online business directory and relocation network"
      />

      <section className="section">
        <div className="container content-split">
          <div>
            <h2>Online Business Listing, SEO &amp; Brand Promotion</h2>
            <p>
              Welcome to <strong>FatShe™</strong>, an online business listing directory. We offer
              internet marketing and search engine optimization (SEO) services for your business.
            </p>
            <p>
              We undertake all kinds of digital marketing tailored to the responsiveness of the
              products or services you want to promote. Our expertise in social media marketing
              helps growing businesses build stronger brand awareness and connect with high-intent
              customers.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.25rem' }}>
              <Link to="/advertise-with-us" className="btn btn--brand">
                List Your Business
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link to="/contact-us" className="btn btn--primary">
                Contact Our Team
              </Link>
            </div>
          </div>

          <div>
            <img
              src="/images/business-directory.jpg"
              alt="FatShe online business directory and digital marketing showcase"
              width={640}
              height={400}
              loading="lazy"
              className="rounded-img"
            />
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="city-directory-heading">
        <div className="container">
          <h2 id="city-directory-heading">Explore Top City Relocation Directories</h2>
          <p>
            Browse verified local and intercity packers and movers by city, compare transparent
            pricing estimates, and read real customer reviews.
          </p>

          <div className="card-grid" style={{ marginTop: '1.5rem' }}>
            <article className="card">
              <Building2 size={28} color="var(--color-brand-600)" aria-hidden="true" />
              <h3>Packers &amp; Movers Bangalore</h3>
              <p>
                Local Whitefield &amp; city-wide shifting, 15-minute WhatsApp video surveys, Smart TV
                care, and intercity rates to Kolkata, Mumbai, and Pune.
              </p>
              <Link to="/packers-and-movers-bangalore" style={{ fontWeight: 600, marginTop: 'auto' }}>
                View Bangalore Directory →
              </Link>
            </article>

            <article className="card">
              <ShieldCheck size={28} color="var(--color-brand-600)" aria-hidden="true" />
              <h3>Packers &amp; Movers Delhi NCR</h3>
              <p>
                Dwarka Sectors 6–23, East, West, North &amp; South Delhi coverage with verified
                customer reviews and intercity moving support.
              </p>
              <Link to="/packers-movers-delhi" style={{ fontWeight: 600, marginTop: 'auto' }}>
                View Delhi NCR Directory →
              </Link>
            </article>

            <article className="card">
              <Globe size={28} color="var(--color-brand-600)" aria-hidden="true" />
              <h3>Packers &amp; Movers Mumbai</h3>
              <p>
                Pan-India and worldwide relocation, multi-layer safety packing, car &amp; bike
                transportation, and 15+ verified client reviews.
              </p>
              <Link to="/packers-movers-mumbai" style={{ fontWeight: 600, marginTop: 'auto' }}>
                View Mumbai Directory →
              </Link>
            </article>

            <article className="card">
              <Megaphone size={28} color="var(--color-brand-600)" aria-hidden="true" />
              <h3>Advertise on FatShe™ Top 5</h3>
              <p>
                Get featured in front of thousands of active relocation and service seekers with
                custom visibility plans.
              </p>
              <Link to="/advertise-with-us" style={{ fontWeight: 600, marginTop: 'auto' }}>
                Explore Listing Plans →
              </Link>
            </article>
          </div>
        </div>
      </section>
    </Layout>
  );
}
