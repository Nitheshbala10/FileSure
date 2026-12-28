
export default function CompanyCardSkeleton() {

  return (

    <article
      className="company-card skeleton-card"
      aria-hidden="true"
    >

      <div className="skeleton-header">

        <div className="skeleton skeleton-icon" />

        <div className="skeleton-title-group">

          <div className="skeleton skeleton-title" />

          <div className="skeleton skeleton-number" />

        </div>

        <div className="skeleton skeleton-status" />

      </div>

      <div className="skeleton skeleton-match" />

      <div className="skeleton-details">

        {[0, 1, 2].map(index => (

          <div key={index}>

            <div className="skeleton skeleton-label" />

            <div className="skeleton skeleton-value" />

          </div>

        ))}

      </div>

    </article>

  );
}
