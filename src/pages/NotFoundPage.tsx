import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { SEOHead } from '../components/SEOHead';

export function NotFoundPage() {
  return (
    <Layout>
      <SEOHead
        title="Page Not Found | FatShe™ Business Directory"
        description="The requested page could not be found on FatShe™ Business Directory."
        canonicalPath="/"
      />
      <section className="section">
        <div className="container">
          <h1>Page Not Found</h1>
          <p>
            The page you are looking for may have moved or been updated. Explore our verified
            directory pages below:
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1rem' }}>
            <Link to="/" className="btn btn--brand">
              Go to Home
            </Link>
            <Link to="/packers-and-movers-bangalore" className="btn btn--primary">
              Bangalore Directory
            </Link>
            <Link to="/packers-movers-delhi" className="btn btn--primary">
              Delhi NCR Directory
            </Link>
            <Link to="/packers-movers-mumbai" className="btn btn--primary">
              Mumbai Directory
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
