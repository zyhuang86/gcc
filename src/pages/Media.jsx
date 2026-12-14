import { useOutletContext } from 'react-router-dom';
import Gallery from '../components/Gallery.jsx';
import { gallery } from '../content.js';

export default function Media() {
  const { t } = useOutletContext();
  return (
    <section className="media-page">
      <div className="container">
        <h2 className="media-heading">{t.mediaHeading}</h2>
        <Gallery images={gallery} />
      </div>
    </section>
  );
}
