// Two-column content row: text on one side, a framed image on the other.
export default function Feature({ id, variant = 'a', image, imageAlt, round, children }) {
  return (
    <section id={id} className={`section section-${variant}`}>
      <div className="container feature">
        <div className="feature-text">
          <hr className="section-heading-spacer" />
          {children}
        </div>
        {image && (
          <div className="feature-image">
            <img className={round ? 'framed portrait' : 'framed'} src={image} alt={imageAlt || ''} />
          </div>
        )}
      </div>
    </section>
  );
}
