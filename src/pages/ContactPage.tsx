import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Layout } from '../components/Layout';
import { HeroSection } from '../components/HeroSection';
import { SEOHead } from '../components/SEOHead';
import { SITE_CONTACT } from '../data/siteData';

export function ContactPage() {
  return (
    <Layout>
      <SEOHead
        title="Contact Us | FatShe™ Business Directory (sheetal.net)"
        description="Contact FatShe™ Business Directory for moving quotes, customer support, or Top 5 business listing advertisements. Call 8121951331 / 8097631623 or email contact@sheetal.net."
        canonicalPath="/contact-us"
        keywords="contact FatShe, sheetal.net contact, packers and movers helpline India"
        ogImage="/images/contact-us.jpg"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact Us', path: '/contact-us' },
        ]}
      />

      <HeroSection
        eyebrow="Customer Support & Business Inquiries"
        title="Contact FatShe™ Business Directory"
        subtitle="Reach our team by phone, WhatsApp, or email for moving quote assistance, listing inquiries, or directory support."
        caption="FatShe™ Support — Monday to Saturday, 10:00 AM to 8:00 PM"
        imageSrc="/images/contact-us.jpg"
        imageWidth={448}
        imageHeight={280}
        imageAlt="Contact FatShe Business Directory customer support"
      />

      <section className="section">
        <div className="container">
          <nav aria-label="Breadcrumb">
            <ol className="breadcrumb">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">Contact Us</li>
            </ol>
          </nav>

          <div className="content-split">
            <div>
              <h2>For All Queries, Reach Us Directly</h2>
              <div className="card-grid" style={{ marginTop: '1rem' }}>
                <div className="card">
                  <Phone size={22} color="var(--color-brand-600)" aria-hidden="true" />
                  <h3>Phone Helplines</h3>
                  <p style={{ margin: 0 }}>
                    Jio: <a href={SITE_CONTACT.jioHref}>{SITE_CONTACT.jioPhone}</a>
                    <br />
                    Airtel: <a href={SITE_CONTACT.airtelHref}>{SITE_CONTACT.airtelPhone}</a>
                  </p>
                </div>

                <div className="card">
                  <Mail size={22} color="var(--color-brand-600)" aria-hidden="true" />
                  <h3>Email Addresses</h3>
                  <p style={{ margin: 0 }}>
                    General: <a href={`mailto:${SITE_CONTACT.email}`}>{SITE_CONTACT.email}</a>
                    <br />
                    Advertising: <a href={`mailto:${SITE_CONTACT.advertiseEmail}`}>{SITE_CONTACT.advertiseEmail}</a>
                  </p>
                </div>

                <div className="card">
                  <MapPin size={22} color="var(--color-brand-600)" aria-hidden="true" />
                  <h3>Office Address</h3>
                  <p style={{ margin: 0 }}>{SITE_CONTACT.address}</p>
                </div>

                <div className="card">
                  <Clock size={22} color="var(--color-brand-600)" aria-hidden="true" />
                  <h3>Office Timings</h3>
                  <p style={{ margin: 0 }}>
                    {SITE_CONTACT.timings}
                    <br />
                    {SITE_CONTACT.sundayStatus}
                  </p>
                </div>
              </div>

              <div style={{ marginTop: '1.25rem' }}>
                <a
                  href={SITE_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--whatsapp"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div>
              <img
                src="/images/contact-us.jpg"
                alt="Contact FatShe customer service desk"
                width={448}
                height={280}
                loading="lazy"
                className="rounded-img"
              />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
