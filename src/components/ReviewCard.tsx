import { Star } from 'lucide-react';
import type { ReviewItem } from '../data/siteData';

export function ReviewCard({ review }: { review: ReviewItem }) {
  const stars = review.rating ?? 5;
  return (
    <article className="card">
      <div
        style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', color: '#d97706' }}
        aria-label={`${stars} out of 5 stars`}
      >
        {Array.from({ length: stars }).map((_, i) => (
          <Star key={i} size={16} fill="currentColor" aria-hidden="true" />
        ))}
      </div>
      <p style={{ margin: 0, color: 'var(--color-text)' }}>“{review.quote}”</p>
      <div style={{ marginBlockStart: 'auto', paddingBlockStart: '0.5rem' }}>
        <strong style={{ display: 'block', color: 'var(--color-navy-900)' }}>
          {review.author}
        </strong>
        {(review.role || review.route) && (
          <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
            {[review.role, review.route].filter(Boolean).join(' · ')}
          </span>
        )}
      </div>
    </article>
  );
}
