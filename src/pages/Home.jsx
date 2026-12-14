import { useOutletContext } from 'react-router-dom';
import Feature from '../components/Feature.jsx';
import { church, eventImage, links } from '../content.js';

export default function Home() {
  const { t } = useOutletContext();

  return (
    <>
      <header className="intro-header">
        <div className="container intro-message">
          <h1>{t.hero.title}</h1>
          {t.hero.subtitle && <h3>{t.hero.subtitle}</h3>}
          <hr className="intro-divider" />
          <div className="intro-lines">
            {t.hero.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>
      </header>

      {t.event?.show && (
        <Feature id="events" variant="b" image={eventImage}>
          <h2 className="section-heading">
            <span className="new-badge">{t.event.badge}</span> {t.event.title}
          </h2>
          <p className="lead">{t.event.text}</p>
          <p className="lead">
            {t.event.locationLabel}
            {t.event.location.map((l) => (
              <span key={l}>
                <br />
                {l}
              </span>
            ))}
          </p>
        </Feature>
      )}

      <Feature id="about" variant="a" image="/img/chinese-bible.jpg">
        {t.about.map((block) => (
          <div key={block.heading}>
            <h2 className="section-heading">{block.heading}</h2>
            <p className="lead">
              {block.text}
              {block.cite && (
                <>
                  <br />
                  <br />
                  <i>{block.cite}</i>
                </>
              )}
            </p>
          </div>
        ))}
      </Feature>

      <Feature id="worship" variant="b" image="/img/prayer-bible.jpg" imageAlt="Worship">
        <h2 className="section-heading">{t.worship.heading}</h2>
        {t.worship.intro && <p className="lead">{t.worship.intro}</p>}
        {t.worship.groups.map((g) => (
          <div key={g.title} className="schedule-group">
            <h4>{g.title}</h4>
            {g.items.map((item) => (
              <p key={item} className="lead">
                {item}
              </p>
            ))}
          </div>
        ))}
        {t.worship.note && <p>{t.worship.note}</p>}
      </Feature>

      <Feature id="contact" variant="a" image="/img/pastorLee.png" imageAlt={t.contact.pastorAlt} round>
        <h2 className="section-heading">{t.contact.heading}</h2>
        <h4>{t.contact.addressLabel}</h4>
        <p>
          {church.address[0]}
          <br />
          {church.address[1]}
        </p>
        <p>
          {t.contact.phoneLabel}
          <a href={church.phoneHref}>{church.phone}</a>
        </p>
        <p className="lead contact-message">{t.contact.message}</p>
        {t.contact.signature && <p>{t.contact.signature}</p>}
      </Feature>

      <Feature id="donation" variant="a" image="/img/donation.jpeg" round>
        <h2 className="section-heading">{t.donation.heading}</h2>
        <h4>{t.donation.label}</h4>
        <p className="lead contact-message">{t.donation.message}</p>
        <p>
          {church.pobox[0]}
          <br />
          {church.pobox[1]}
          <br />
          {church.pobox[2]}
        </p>
      </Feature>

      <section id="links" className="section section-b">
        <div className="container">
          <h2>{t.linksHeading}</h2>
          <hr className="links-divider" />
          <div className="links-list">
            {links.map((l) => (
              <div key={l.href}>
                <p>
                  <a href={l.href} target="_blank" rel="noreferrer">
                    {l.label}
                  </a>
                  {l.note && ` ${l.note}`}
                </p>
                {l.questions && (
                  <ul>
                    {l.questions.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
