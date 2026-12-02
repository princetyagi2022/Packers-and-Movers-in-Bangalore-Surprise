import { Link } from 'react-router-dom';
import { Mail, Phone, TrendingUp, Users } from 'lucide-react';
import { Layout } from '../components/Layout';
import { HeroSection } from '../components/HeroSection';
import { SEOHead } from '../components/SEOHead';
import { SITE_CONTACT } from '../data/siteData';

export function AdvertisePage() {
  return (
    <Layout>
      <SEOHead
        title="Advertise Your Business on FatShe™ Top 5 Directory"
        description="Boost your brand visibility on FatShe™ Business Directory (sheetal.net). Reach high-intent customers searching on Google with custom Top 5 listing plans."
        canonicalPath="/advertise-with-us"
        keywords="advertise packers and movers, FatShe top 5 listing, business directory advertising India"
        ogImage="/images/advertise-here.jpg"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Advertise With Us', path: '/advertise-with-us' },
        ]}
      />

      <HeroSection
        eyebrow="FatShe™ Top 5 Sponsored Listings"
        title="Advertise Your Business With FatShe™"
        subtitle="Get maximum online visibility in front of high-intent relocation customers searching organically across India."
        caption="FatShe™ Top 5 Business Listing Directory — Partner With Us"
        imageSrc="/images/advertise-here.jpg"
        imageWidth={360}
        imageHeight={240}
        imageAlt="Advertise your business on FatShe Top 5 business directory"
      />

      <section className="section">
        <div className="container">
          <nav aria-label="Breadcrumb">
            <ol className="breadcrumb">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">Advertise With Us</li>
            </ol>
          </nav>

          <div className="content-split">
            <div>
              <h2>Reach Potential Buyers Searching on Google</h2>
              <p>
                <strong>FatShe™ Business Directory</strong> is built to help moving companies and
                service businesses achieve top online visibility. When potential customers search
                for reliable service providers, your listing places your brand and direct call-to-action
                front and center.
              </p>
              <p>
                We offer custom visibility plans tailored to your target cities and service
                categories. Because we restrict the number of listings per category to maintain
                high quality, featured partners enjoy stronger lead conversion from organic search
                traffic.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.25rem' }}>
                <a href={`mailto:${SITE_CONTACT.advertiseEmail}`} className="btn btn--brand">
                  <Mail size={18} aria-hidden="true" />
                  Email: {SITE_CONTACT.advertiseEmail}
                </a>
                <a href={SITE_CONTACT.jioHref} className="btn btn--primary">
                  <Phone size={18} aria-hidden="true" />
                  Call: {SITE_CONTACT.jioPhone}
                </a>
              </div>
            </div>

            <div>
              <img
                src="/images/advertise-here.jpg"
                alt="Advertise Here on FatShe Top 5 Business Directory"
                width={360}
                height={240}
                loading="lazy"
                className="rounded-img"
              />
            </div>
          </div>

          <div className="card-grid" style={{ marginTop: '2.5rem' }}>
            <article className="card">
              <TrendingUp size={26} color="var(--color-brand-600)" aria-hidden="true" />
              <h3>High-Intent Organic Traffic</h3>
              <p style={{ margin: 0 }}>
                Connect directly with users actively searching for packers, movers, and local
                services on Google.
              </p>
            </article>
            <article className="card">
              <Users size={26} color="var(--color-brand-600)" aria-hidden="true" />
              <h3>Limited Top 5 Slots</h3>
              <p style={{ margin: 0 }}>
                Strict listing caps per city keep competition fair and maximize qualified calls and
                WhatsApp inquiries for your business.
              </p>
            </article>
          </div>
        </div>
      </section>
    </Layout>
  );
}
